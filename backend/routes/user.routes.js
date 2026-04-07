const router = require('express').Router();
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const ctrl = require('../controllers/user.controller');
router.use(authenticate, authorize('admin'));
router.get('/', ctrl.getAll);
router.put('/:id/role', ctrl.updateRole);
router.put('/:id/toggle', ctrl.toggleActive);
router.delete('/:id', ctrl.remove);
module.exports = router;
