const router = require('express').Router();
const { authenticate } = require('../middlewares/auth.middleware');
const ctrl = require('../controllers/notification.controller');
router.use(authenticate);
router.get('/', ctrl.getAll);
router.put('/read-all', ctrl.markRead);
module.exports = router;
