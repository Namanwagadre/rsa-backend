const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require('dotenv').config();

// Express app initialize karna
const app = express();


// Middlewares (Security aur JSON data handle karne ke liye)
app.use(cors());
app.use(express.json()); // Taki frontend se aane wala JSON data read ho sake


app.get('/', (req, res) => {
  res.send('Roadside Assistance API is running!');
});

// Auth Routes
app.use('/api/auth', require('./routes/authRoutes'));
//vehical route
app.use('/api/vehicles', require('./routes/vehicleRoutes'));
// Service Request Routes 
app.use('/api/requests', require('./routes/requestRoutes'));
// Mechanic Routes 
app.use('/api/mechanics', require('./routes/mechanicRoutes'));


// MongoDB Connection

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1); // Agar connect nahi hua to server band kar do
  }
};

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});

