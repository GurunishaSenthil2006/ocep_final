const { CourseObjective, Assessment, User } = require('../models');

exports.create = async (req, res) => {
  try {
    const { course_code, objective, bloom_level } = req.body;
    const obj = await CourseObjective.create({ faculty_id: req.user.id, course_code, objective, bloom_level });
    res.status(201).json({ success: true, data: obj });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.getAll = async (req, res) => {
  try {
    const where = req.user.role === 'admin' ? {} : { faculty_id: req.user.id };
    if (req.query.course_code) where.course_code = req.query.course_code;
    const objs = await CourseObjective.findAll({ where, include: [Assessment], order: [['created_at','DESC']] });
    res.json({ success: true, data: objs });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.addAssessment = async (req, res) => {
  try {
    const { title, type, due_date, max_marks, course_code } = req.body;
    const obj = await CourseObjective.findOne({ where: { id: req.params.id, faculty_id: req.user.id } });
    if (!obj) return res.status(404).json({ success: false, message: 'Objective not found' });
    const assessment = await Assessment.create({ faculty_id: req.user.id, objective_id: obj.id, course_code: course_code || obj.course_code, title, type, due_date, max_marks });
    res.status(201).json({ success: true, data: assessment });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.getAssessments = async (req, res) => {
  try {
    const where = req.user.role === 'admin' ? {} : { faculty_id: req.user.id };
    const assessments = await Assessment.findAll({ where, include: [{ model: CourseObjective, attributes: ['id','course_code','objective'] }], order: [['created_at','DESC']] });
    res.json({ success: true, data: assessments });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.remove = async (req, res) => {
  try {
    const obj = await CourseObjective.findOne({ where: { id: req.params.id, faculty_id: req.user.id } });
    if (!obj) return res.status(404).json({ success: false, message: 'Objective not found' });
    await obj.destroy();
    res.json({ success: true, message: 'Deleted' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
