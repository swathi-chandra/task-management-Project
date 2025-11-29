const express = require('express');
const cors = require('cors');
const tasksRoutes = require('./router/tasks');
const { login, logout } = require('./auth/users');

const app = express();
app.use(express.json());
app.use(cors());  // Enable CORS for frontend

// Auth routes
app.post('/login', login);
app.post('/logout', logout);

// Task routes (protected)
app.use('/tasks', tasksRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});


app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});