const { sequelize } = require('../config/database');
const { DataTypes } = require('sequelize');

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(150), unique: true, allowNull: false },
  password_hash: { type: DataTypes.STRING(255), allowNull: false },
  role: { type: DataTypes.ENUM('admin','faculty','student'), defaultValue: 'student' },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true }
}, { tableName: 'users', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' });

const Goal = sequelize.define('Goal', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  title: { type: DataTypes.STRING(200), allowNull: false },
  description: DataTypes.TEXT,
  target_date: DataTypes.DATEONLY,
  status: { type: DataTypes.ENUM('active','completed','abandoned'), defaultValue: 'active' }
}, { tableName: 'goals', timestamps: true, createdAt: 'created_at', updatedAt: false });

const StudyPlan = sequelize.define('StudyPlan', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  goal_id: { type: DataTypes.INTEGER, allowNull: false },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  title: { type: DataTypes.STRING(200), allowNull: false },
  start_date: DataTypes.DATEONLY, end_date: DataTypes.DATEONLY,
  status: { type: DataTypes.ENUM('draft','active','completed'), defaultValue: 'active' }
}, { tableName: 'study_plans', timestamps: true, createdAt: 'created_at', updatedAt: false });

const Task = sequelize.define('Task', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  study_plan_id: { type: DataTypes.INTEGER, allowNull: false },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  title: { type: DataTypes.STRING(200), allowNull: false },
  due_date: DataTypes.DATEONLY,
  is_completed: { type: DataTypes.BOOLEAN, defaultValue: false },
  completed_at: DataTypes.DATE
}, { tableName: 'tasks', timestamps: true, createdAt: 'created_at', updatedAt: false });

const Reflection = sequelize.define('Reflection', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  goal_id: { type: DataTypes.INTEGER, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
  sentiment_score: { type: DataTypes.FLOAT, defaultValue: 0.5 },
  sentiment_label: { type: DataTypes.STRING(20), defaultValue: 'neutral' },
  burnout_risk: { type: DataTypes.BOOLEAN, defaultValue: false }
}, { tableName: 'reflections', timestamps: true, createdAt: 'submitted_at', updatedAt: false });

const ConsistencyScore = sequelize.define('ConsistencyScore', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  goal_id: { type: DataTypes.INTEGER, allowNull: false },
  task_completion_rate: { type: DataTypes.FLOAT, defaultValue: 0 },
  sentiment_avg: { type: DataTypes.FLOAT, defaultValue: 0.5 },
  progress_frequency: { type: DataTypes.FLOAT, defaultValue: 0 },
  deadline_adherence: { type: DataTypes.FLOAT, defaultValue: 0 },
  total_score: { type: DataTypes.FLOAT, defaultValue: 0 },
  calculated_on: DataTypes.DATEONLY
}, { tableName: 'consistency_scores', timestamps: false });

const CourseObjective = sequelize.define('CourseObjective', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  faculty_id: { type: DataTypes.INTEGER, allowNull: false },
  course_code: { type: DataTypes.STRING(20), allowNull: false },
  objective: { type: DataTypes.TEXT, allowNull: false },
  bloom_level: { type: DataTypes.INTEGER, defaultValue: 1 }
}, { tableName: 'course_objectives', timestamps: true, createdAt: 'created_at', updatedAt: false });

const Assessment = sequelize.define('Assessment', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  faculty_id: { type: DataTypes.INTEGER, allowNull: false },
  objective_id: DataTypes.INTEGER, course_code: DataTypes.STRING(20),
  title: { type: DataTypes.STRING(200), allowNull: false },
  type: { type: DataTypes.ENUM('quiz','assignment','exam','project'), defaultValue: 'assignment' },
  due_date: DataTypes.DATEONLY, max_marks: { type: DataTypes.INTEGER, defaultValue: 100 }
}, { tableName: 'assessments', timestamps: true, createdAt: 'created_at', updatedAt: false });

const Notification = sequelize.define('Notification', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  message: { type: DataTypes.TEXT, allowNull: false },
  type: { type: DataTypes.ENUM('reminder','alert','achievement','info'), defaultValue: 'info' },
  is_read: { type: DataTypes.BOOLEAN, defaultValue: false }
}, { tableName: 'notifications', timestamps: true, createdAt: 'created_at', updatedAt: false });

User.hasMany(Goal, { foreignKey: 'user_id' }); Goal.belongsTo(User, { foreignKey: 'user_id' });
Goal.hasMany(StudyPlan, { foreignKey: 'goal_id' }); StudyPlan.belongsTo(Goal, { foreignKey: 'goal_id' });
User.hasMany(StudyPlan, { foreignKey: 'user_id' });
StudyPlan.hasMany(Task, { foreignKey: 'study_plan_id' }); Task.belongsTo(StudyPlan, { foreignKey: 'study_plan_id' });
User.hasMany(Task, { foreignKey: 'user_id' });
User.hasMany(Reflection, { foreignKey: 'user_id' }); Reflection.belongsTo(User, { foreignKey: 'user_id' });
Goal.hasMany(Reflection, { foreignKey: 'goal_id' }); Reflection.belongsTo(Goal, { foreignKey: 'goal_id' });
User.hasMany(ConsistencyScore, { foreignKey: 'user_id' }); Goal.hasMany(ConsistencyScore, { foreignKey: 'goal_id' });
User.hasMany(CourseObjective, { foreignKey: 'faculty_id' }); CourseObjective.belongsTo(User, { foreignKey: 'faculty_id' });
CourseObjective.hasMany(Assessment, { foreignKey: 'objective_id' }); Assessment.belongsTo(CourseObjective, { foreignKey: 'objective_id' });
User.hasMany(Notification, { foreignKey: 'user_id' }); Notification.belongsTo(User, { foreignKey: 'user_id' });

module.exports = { User, Goal, StudyPlan, Task, Reflection, ConsistencyScore, CourseObjective, Assessment, Notification, sequelize };
