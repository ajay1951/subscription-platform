// Load environment variables at the very top
require('dotenv').config();
const express = require('express');
const cors = require('cors');
// We will create the db connection file next
// const connectDB = require('./config/db');
const connectDB = require('./config/db');
// Initialize Express app
const app = express();



// Connect to Database
// connectDB();
connectDB();
// Middleware
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // Allow the server to accept JSON data

// Define Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/content', require('./routes/content'));
app.use('/api/payments', require('./routes/payments'));
app.use('/api/profile', require('./routes/profile'));
app.use('/api/admin', require('./routes/admin'));

// Basic route for testing
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Define Routes (we will add these later)
// app.use('/api/auth', require('./routes/auth'));
// app.use('/api/content', require('./routes/content'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));