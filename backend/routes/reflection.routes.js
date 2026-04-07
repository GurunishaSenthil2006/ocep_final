const router = require('express').Router();
const { authenticate } = require('../middlewares/auth.middleware');
const ctrl = require('../controllers/reflection.controller');
router.use(authenticate);
router.post('/', ctrl.submit);
router.get('/', ctrl.getAll);
module.exports = router;
