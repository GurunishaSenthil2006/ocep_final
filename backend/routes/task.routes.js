const router = require('express').Router();
const { authenticate } = require('../middlewares/auth.middleware');
const ctrl = require('../controllers/task.controller');
router.use(authenticate);
router.post('/', ctrl.create);
router.get('/plan/:planId', ctrl.getByPlan);
router.put('/:id/status', ctrl.updateStatus);
router.delete('/:id', ctrl.remove);
module.exports = router;
