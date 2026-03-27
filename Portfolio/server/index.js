require('dotenv').config();
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db.js');
const portfolioRoutes = require('./routes/portfolioRoutes.js');
const compression = require('compression');


const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

// Middleware
app.use(compression());
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', portfolioRoutes);

// Basic Route
app.get('/', (req, res) => {
  res.send('Portfolio API is running...');
});




app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
