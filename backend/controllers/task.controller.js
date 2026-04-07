const { Task, StudyPlan } = require('../models');

exports.create = async (req, res) => {
  try {
    const { study_plan_id, title, due_date } = req.body;
    const plan = await StudyPlan.findOne({ where: { id: study_plan_id, user_id: req.user.id } });
    if (!plan) return res.status(404).json({ success: false, message: 'Study plan not found' });
    const task = await Task.create({ study_plan_id, user_id: req.user.id, title, due_date });
    res.status(201).json({ success: true, data: task });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.updateStatus = async (req, res) => {
  try {
    const task = await Task.findOne({ where: { id: req.params.id, user_id: req.user.id } });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    const is_completed = req.body.is_completed;
    await task.update({ is_completed, completed_at: is_completed ? new Date() : null });
    res.json({ success: true, data: task });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.remove = async (req, res) => {
  try {
    const task = await Task.findOne({ where: { id: req.params.id, user_id: req.user.id } });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    await task.destroy();
    res.json({ success: true, message: 'Task deleted' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.getByPlan = async (req, res) => {
  try {
    const tasks = await Task.findAll({ where: { study_plan_id: req.params.planId, user_id: req.user.id }, order: [['created_at','ASC']] });
    res.json({ success: true, data: tasks });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
