const express = require('express');
const app = express();
const port = 3000;

// Middleware
app.use(express.json());

// Import user routes
const userRoutes = require('./routes/users');
app.use('/users', userRoutes);

// Default route
app.get('/', (req, res) => {
  res.send('Hello! Your Node.js server is running 🚀');
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});
