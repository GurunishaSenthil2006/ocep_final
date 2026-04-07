const router = require('express').Router();
const { authenticate } = require('../middlewares/auth.middleware');
const ctrl = require('../controllers/analytics.controller');
router.use(authenticate);
router.get('/dashboard', ctrl.getDashboard);
router.get('/goal/:goalId/score', ctrl.getGoalScore);
module.exports = router;
