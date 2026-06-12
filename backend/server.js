const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const expenseRoutes = require('./routes/expenseRoutes');

dotenv.config();

const app = express();

// 1. CORS ko yahan activate karein (Ye line add karni hai)
app.use(cors()); 

// Parsing JSON payloads
app.use(express.json());

// Routes Setup
app.use('/api/auth', authRoutes);
app.use('/api/expenses', expenseRoutes);

// Global Error Handling Middleware for uncaught pipeline breaks
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ success: false, message: 'Something went wrong inside the server!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server executing securely on port ${PORT}`);
});