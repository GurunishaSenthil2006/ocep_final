const { Goal, StudyPlan, Task, Reflection, ConsistencyScore } = require('../models');

exports.getAll = async (req, res) => {
  try {
    const goals = await Goal.findAll({ where: { user_id: req.user.id }, order: [['created_at', 'DESC']] });
    res.json({ success: true, data: goals });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.create = async (req, res) => {
  try {
    const { title, description, target_date } = req.body;
    const goal = await Goal.create({ user_id: req.user.id, title, description, target_date });
    res.status(201).json({ success: true, data: goal });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.update = async (req, res) => {
  try {
    const goal = await Goal.findOne({ where: { id: req.params.id, user_id: req.user.id } });
    if (!goal) return res.status(404).json({ success: false, message: 'Goal not found' });
    await goal.update(req.body);
    res.json({ success: true, data: goal });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.remove = async (req, res) => {
  try {
    const goal = await Goal.findOne({ where: { id: req.params.id, user_id: req.user.id } });
    if (!goal) return res.status(404).json({ success: false, message: 'Goal not found' });
    await goal.destroy();
    res.json({ success: true, message: 'Goal deleted' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.getOne = async (req, res) => {
  try {
    const goal = await Goal.findOne({ where: { id: req.params.id, user_id: req.user.id }, include: [{ model: StudyPlan, include: [Task] }] });
    if (!goal) return res.status(404).json({ success: false, message: 'Goal not found' });
    res.json({ success: true, data: goal });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
