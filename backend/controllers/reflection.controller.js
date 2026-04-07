const axios = require('axios');
const { Reflection, Goal, ConsistencyScore, Task, Notification } = require('../models');
const { Op } = require('sequelize');

exports.submit = async (req, res) => {
  try {
    const { goal_id, content } = req.body;
    const goal = await Goal.findOne({ where: { id: goal_id, user_id: req.user.id } });
    if (!goal) return res.status(404).json({ success: false, message: 'Goal not found' });

    let sentiment_score = 0.5, sentiment_label = 'neutral', burnout_risk = false;
    try {
      const aiRes = await axios.post(`${process.env.AI_SERVICE_URL}/analyze-reflection`, { text: content }, { timeout: 8000 });
      sentiment_score = aiRes.data.sentiment_score;
      sentiment_label = aiRes.data.sentiment_label;
      burnout_risk = aiRes.data.burnout_risk;
    } catch (e) { console.log('AI service unavailable, using defaults'); }

    const reflection = await Reflection.create({ user_id: req.user.id, goal_id, content, sentiment_score, sentiment_label, burnout_risk });

    if (burnout_risk) {
      await Notification.create({ user_id: req.user.id, message: 'Burnout risk detected. Consider taking a break or adjusting your study plan.', type: 'alert' });
    }

    await exports._computeScore(req.user.id, goal_id);

    res.status(201).json({ success: true, data: { ...reflection.toJSON(), sentiment_score, sentiment_label, burnout_risk } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports._computeScore = async (user_id, goal_id) => {
  const { StudyPlan } = require('../models');
  const plans = await StudyPlan.findAll({ where: { goal_id } });
  const planIds = plans.map(p => p.id);
  const tasks = planIds.length ? await Task.findAll({ where: { study_plan_id: { [Op.in]: planIds } } }) : [];
  const total = tasks.length;
  const completed = tasks.filter(t => t.is_completed).length;
  const task_completion_rate = total > 0 ? completed / total : 0;

  const onTime = tasks.filter(t => t.is_completed && t.completed_at && t.due_date && new Date(t.completed_at) <= new Date(t.due_date)).length;
  const deadline_adherence = completed > 0 ? onTime / completed : 0;

  const reflections = await Reflection.findAll({ where: { user_id, goal_id } });
  const sentiment_avg = reflections.length ? reflections.reduce((s, r) => s + r.sentiment_score, 0) / reflections.length : 0.5;

  const uniqueDays = new Set(reflections.map(r => new Date(r.submitted_at).toDateString())).size;
  const progress_frequency = Math.min(uniqueDays / 7, 1);

  const total_score = parseFloat((0.4 * task_completion_rate + 0.2 * sentiment_avg + 0.2 * progress_frequency + 0.2 * deadline_adherence).toFixed(4));

  await ConsistencyScore.create({ user_id, goal_id, task_completion_rate, sentiment_avg, progress_frequency, deadline_adherence, total_score, calculated_on: new Date().toISOString().split('T')[0] });
  return total_score;
};

exports.getAll = async (req, res) => {
  try {
    const where = { user_id: req.user.id };
    if (req.query.goal_id) where.goal_id = req.query.goal_id;
    const reflections = await Reflection.findAll({ where, order: [['submitted_at','DESC']], include: [{ model: Goal, attributes: ['id','title'] }] });
    res.json({ success: true, data: reflections });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
