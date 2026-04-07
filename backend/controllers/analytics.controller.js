const { ConsistencyScore, Goal, Reflection, Task, StudyPlan } = require('../models');
const { Op } = require('sequelize');

exports.getDashboard = async (req, res) => {
  try {
    const user_id = req.user.id;
    const goals = await Goal.findAll({ where: { user_id } });
    const totalGoals = goals.length;
    const completedGoals = goals.filter(g => g.status === 'completed').length;
    const plans = await StudyPlan.findAll({ where: { user_id } });
    const planIds = plans.map(p => p.id);
    const tasks = planIds.length ? await Task.findAll({ where: { study_plan_id: { [Op.in]: planIds } } }) : [];
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.is_completed).length;
    const reflections = await Reflection.findAll({ where: { user_id } });
    const avgSentiment = reflections.length ? reflections.reduce((s, r) => s + r.sentiment_score, 0) / reflections.length : 0;
    const burnoutCount = reflections.filter(r => r.burnout_risk).length;
    const scores = await ConsistencyScore.findAll({ where: { user_id }, order: [['calculated_on','DESC']], limit: 30 });
    const latestScore = scores.length ? scores[0].total_score : 0;
    res.json({ success: true, data: { totalGoals, completedGoals, totalTasks, completedTasks, reflectionCount: reflections.length, avgSentiment: parseFloat(avgSentiment.toFixed(3)), burnoutCount, latestConsistencyScore: parseFloat(latestScore.toFixed(3)), scoreHistory: scores.reverse() } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.getGoalScore = async (req, res) => {
  try {
    const { reflectionController } = require('./reflection.controller');
    const score = await require('./reflection.controller')._computeScore(req.user.id, req.params.goalId);
    res.json({ success: true, data: { score } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
