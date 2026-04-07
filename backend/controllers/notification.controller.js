const { Notification } = require('../models');

exports.getAll = async (req, res) => {
  try {
    const notifs = await Notification.findAll({ where: { user_id: req.user.id }, order: [['created_at','DESC']], limit: 20 });
    res.json({ success: true, data: notifs });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.markRead = async (req, res) => {
  try {
    await Notification.update({ is_read: true }, { where: { user_id: req.user.id } });
    res.json({ success: true, message: 'Marked all as read' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
