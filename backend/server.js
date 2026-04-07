require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const { sequelize } = require("./config/database");

const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const goalRoutes = require("./routes/goal.routes");
const studyPlanRoutes = require("./routes/studyPlan.routes");
const taskRoutes = require("./routes/task.routes");
const reflectionRoutes = require("./routes/reflection.routes");
const analyticsRoutes = require("./routes/analytics.routes");
const objectiveRoutes = require("./routes/objective.routes");
const notificationRoutes = require("./routes/notification.routes");

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || "*", credentials: true }));
app.use(express.json());

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20 });
app.use("/api/auth", authLimiter);

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/study-plans", studyPlanRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/reflections", reflectionRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/objectives", objectiveRoutes);
app.use("/api/notifications", notificationRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ success: false, message: err.message || "Internal server error" });
});

const PORT = process.env.PORT || 5000;
sequelize.sync({ force: false, alter: true }).then(() => {
  console.log("Database synced");
  app.listen(PORT, () => console.log("Server on port " + PORT));
}).catch(err => { console.error("DB error:", err); process.exit(1); });