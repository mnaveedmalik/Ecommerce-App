const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./src/config/db');
const productRoutes = require('./src/Router/productRoutes');
const authRoutes = require('./src/Router/authRoutes');

// 1. Load Environment Variables (.env file)
dotenv.config();

// 2. Database Connect Karein
connectDB();

const app = express();

// 3. Middlewares
app.use(cors()); // cors
app.use(express.json()); // Taake server JSON data samajh sake

// 4. Routes Register Karein
app.use('/api/products', productRoutes);
app.use('/api/auth', require('./src/Router/authRoutes'));

// 5. Server Start Karein
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});