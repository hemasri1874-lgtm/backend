const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const User = require('./models/User');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Example API route
app.get('/', (req, res) => {
  res.send('Backend is running!');
});


app.post('/api/users', async (req, res) => {
  try {
    const newUser = new User(req.body);   // get data from frontend
    await newUser.save();                 // save to MongoDB
    res.json({ message: 'User saved successfully!' });
  } catch (error) {
    console.error('Error saving user:', error);
    res.status(500).json({ error: 'Failed to save user' });
  }
});


// Example POST route
// app.post('/api/users', async (req, res) => {
//   res.send('User data received');
// });

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
