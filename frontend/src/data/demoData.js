export const demoUser = { id: 1, name: 'Gurunisha', email: 'gurunisha@college.edu', role: 'student' };

export const demoGoals = [
  {
    id: 1, title: 'Master Data Structures & Algorithms',
    description: 'Complete DSA from basics to advanced — arrays, trees, graphs, DP',
    target_date: '2026-06-30', status: 'active',
    tasks: { total: 12, completed: 9 },
    progress: 75
  },
  {
    id: 2, title: 'Full Stack Web Development',
    description: 'Build real projects using React, Node.js, and databases',
    target_date: '2026-07-15', status: 'active',
    tasks: { total: 10, completed: 6 },
    progress: 60
  },
  {
    id: 3, title: 'Machine Learning Fundamentals',
    description: 'Learn ML algorithms, scikit-learn, and build 3 projects',
    target_date: '2026-08-01', status: 'active',
    tasks: { total: 8, completed: 2 },
    progress: 25
  },
  {
    id: 4, title: 'DBMS & SQL Mastery',
    description: 'Complete SQL, normalization, transactions and query optimization',
    target_date: '2026-05-01', status: 'completed',
    tasks: { total: 6, completed: 6 },
    progress: 100
  },
];

export const demoTasks = [
  { id: 1, goal_id: 1, title: 'Arrays & Strings problems (LeetCode 50)', is_completed: true, due_date: '2026-04-01' },
  { id: 2, goal_id: 1, title: 'Linked List implementation & problems', is_completed: true, due_date: '2026-04-05' },
  { id: 3, goal_id: 1, title: 'Stack and Queue problems', is_completed: true, due_date: '2026-04-08' },
  { id: 4, goal_id: 1, title: 'Binary Trees & BST', is_completed: true, due_date: '2026-04-10' },
  { id: 5, goal_id: 1, title: 'Graph BFS & DFS', is_completed: true, due_date: '2026-04-12' },
  { id: 6, goal_id: 1, title: 'Dynamic Programming basics', is_completed: true, due_date: '2026-04-15' },
  { id: 7, goal_id: 1, title: 'Backtracking problems', is_completed: true, due_date: '2026-04-18' },
  { id: 8, goal_id: 1, title: 'Heap & Priority Queue', is_completed: true, due_date: '2026-04-20' },
  { id: 9, goal_id: 1, title: 'Greedy algorithms', is_completed: true, due_date: '2026-04-22' },
  { id: 10, goal_id: 1, title: 'Advanced DP (LCS, Knapsack)', is_completed: false, due_date: '2026-04-25' },
  { id: 11, goal_id: 1, title: 'Graph advanced (Dijkstra, Floyd)', is_completed: false, due_date: '2026-04-28' },
  { id: 12, goal_id: 1, title: 'Mock interview practice (10 problems)', is_completed: false, due_date: '2026-05-05' },

  { id: 13, goal_id: 2, title: 'HTML & CSS fundamentals', is_completed: true, due_date: '2026-03-15' },
  { id: 14, goal_id: 2, title: 'JavaScript ES6+ concepts', is_completed: true, due_date: '2026-03-22' },
  { id: 15, goal_id: 2, title: 'React basics & hooks', is_completed: true, due_date: '2026-03-30' },
  { id: 16, goal_id: 2, title: 'Node.js & Express API', is_completed: true, due_date: '2026-04-05' },
  { id: 17, goal_id: 2, title: 'Database integration (MySQL/SQLite)', is_completed: true, due_date: '2026-04-10' },
  { id: 18, goal_id: 2, title: 'Authentication & JWT', is_completed: true, due_date: '2026-04-12' },
  { id: 19, goal_id: 2, title: 'Build Portfolio project', is_completed: false, due_date: '2026-04-20' },
  { id: 20, goal_id: 2, title: 'Deploy on Vercel & Render', is_completed: false, due_date: '2026-04-25' },
  { id: 21, goal_id: 2, title: 'Add tests (Jest)', is_completed: false, due_date: '2026-05-01' },
  { id: 22, goal_id: 2, title: 'Code review & optimization', is_completed: false, due_date: '2026-05-10' },
];

export const demoReflections = [
  { id: 1, content: 'Completed arrays and strings. Feeling confident about sliding window problems!', sentiment_label: 'positive', sentiment_score: 0.85, burnout_risk: false, submitted_at: '2026-04-01', goal_id: 1 },
  { id: 2, content: 'Struggled with linked list reversal today. Spent 3 hours but finally got it.', sentiment_label: 'neutral', sentiment_score: 0.55, burnout_risk: false, submitted_at: '2026-04-05', goal_id: 1 },
  { id: 3, content: 'Graph problems are really hard. Feeling a bit overwhelmed with the complexity.', sentiment_label: 'negative', sentiment_score: 0.3, burnout_risk: true, submitted_at: '2026-04-12', goal_id: 1 },
  { id: 4, content: 'React hooks finally clicked today! Built a small todo app from scratch.', sentiment_label: 'positive', sentiment_score: 0.9, burnout_risk: false, submitted_at: '2026-04-02', goal_id: 2 },
  { id: 5, content: 'Set up Node backend with Express. APIs working smoothly.', sentiment_label: 'positive', sentiment_score: 0.8, burnout_risk: false, submitted_at: '2026-04-08', goal_id: 2 },
];

export const demoScoreHistory = [
  { date: 'Mar 10', score: 42 },
  { date: 'Mar 17', score: 55 },
  { date: 'Mar 24', score: 61 },
  { date: 'Mar 31', score: 58 },
  { date: 'Apr 7',  score: 72 },
  { date: 'Apr 14', score: 78 },
  { date: 'Apr 21', score: 74 },
  { date: 'Apr 28', score: 83 },
];

export const demoWeeklyActivity = [
  { day: 'Mon', tasks: 3, hours: 2.5 },
  { day: 'Tue', tasks: 5, hours: 4 },
  { day: 'Wed', tasks: 2, hours: 1.5 },
  { day: 'Thu', tasks: 4, hours: 3.5 },
  { day: 'Fri', tasks: 6, hours: 5 },
  { day: 'Sat', tasks: 7, hours: 6 },
  { day: 'Sun', tasks: 1, hours: 1 },
];

export const demoBreakdown = {
  taskCompletionRate: 0.78,
  sentimentAvg: 0.68,
  progressFrequency: 0.82,
  deadlineAdherence: 0.71,
  latestScore: 0.83,
};