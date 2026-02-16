const express = require('express');
const router = express.Router();

// Mock user data for testing
const users = [
  { id: 1, email: 'user@example.com', password: 'password123', name: 'Test User' }
];

// Login route
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  
  // Find user by email
  const user = users.find(u => u.email === email);
  
  // Check if user exists and password matches
  if (!user || user.password !== password) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  
  // Return user data (in a real app, you would generate a JWT token here)
  res.json({
    id: user.id,
    email: user.email,
    name: user.name,
    token: 'mock-jwt-token'
  });
});

// Register route
router.post('/register', (req, res) => {
  const { email, password, name } = req.body;
  
  // Check if user already exists
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: 'User already exists' });
  }
  
  // Create new user
  const newUser = {
    id: users.length + 1,
    email,
    password,
    name
  };
  
  // Add to users array (in a real app, you would save to database)
  users.push(newUser);
  
  // Return user data
  res.status(201).json({
    id: newUser.id,
    email: newUser.email,
    name: newUser.name,
    token: 'mock-jwt-token'
  });
});

// Get current user route
router.get('/me', (req, res) => {
  // In a real app, you would verify the JWT token and get the user from the database
  const user = users[0];
  
  res.json({
    id: user.id,
    email: user.email,
    name: user.name
  });
});

module.exports = router;
