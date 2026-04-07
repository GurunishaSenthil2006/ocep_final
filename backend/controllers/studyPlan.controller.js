const { StudyPlan, Task, Goal } = require('../models');

exports.getByGoal = async (req, res) => {
  try {
    const plans = await StudyPlan.findAll({ where: { goal_id: req.params.goalId, user_id: req.user.id }, include: [Task] });
    res.json({ success: true, data: plans });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.create = async (req, res) => {
  try {
    const { goal_id, title, start_date, end_date } = req.body;
    const goal = await Goal.findOne({ where: { id: goal_id, user_id: req.user.id } });
    if (!goal) return res.status(404).json({ success: false, message: 'Goal not found' });
    const plan = await StudyPlan.create({ goal_id, user_id: req.user.id, title, start_date, end_date });
    res.status(201).json({ success: true, data: plan });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.update = async (req, res) => {
  try {
    const plan = await StudyPlan.findOne({ where: { id: req.params.id, user_id: req.user.id } });
    if (!plan) return res.status(404).json({ success: false, message: 'Plan not found' });
    await plan.update(req.body);
    res.json({ success: true, data: plan });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.remove = async (req, res) => {
  try {
    const plan = await StudyPlan.findOne({ where: { id: req.params.id, user_id: req.user.id } });
    if (!plan) return res.status(404).json({ success: false, message: 'Plan not found' });
    await plan.destroy();
    res.json({ success: true, message: 'Plan deleted' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.getAll = async (req, res) => {
  try {
    const plans = await StudyPlan.findAll({ where: { user_id: req.user.id }, include: [Task, { model: Goal, attributes: ['id','title'] }], order: [['created_at','DESC']] });
    res.json({ success: true, data: plans });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
