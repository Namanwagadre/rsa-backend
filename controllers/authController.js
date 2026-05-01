const User = require('../models/UserModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// 1. User Registration API
exports.register = async (req, res) => {
  try {
    const { name, phoneNumber, password, role } = req.body;

    // Check karein ki user pehle se exist to nahi karta
    const existingUser = await User.findOne({ phoneNumber });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists with this phone number" });
    }

    // Password ko encrypt (hash) karein
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Naya user create karein
    const user = new User({
      name,
      phoneNumber,
      password: hashedPassword,
      role: role || 'customer' // Agar role nahi bheja, to default 'customer' banega
    });

    await user.save();
    res.status(201).json({ message: "User registered successfully!" });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// 2. User Login API
exports.login = async (req, res) => {
  try {
    const { phoneNumber, password } = req.body;

    // Check karein ki user database mein hai ya nahi
    const user = await User.findOne({ phoneNumber });
    if (!user) {
      return res.status(400).json({ message: "Invalid phone number or password" });
    }

    // Password match karein
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid phone number or password" });
    }

    
    const token = jwt.sign(
      { userId: user._id, role: user.role }, 
      process.env.JWT_SECRET, 
      { expiresIn: '7d' } 
    );

    res.status(200).json({
      message: "Login successful",
      token,
      
      user: { 
        id: user._id, 
        name: user.name, 
        role: user.role,
        phoneNumber: user.phoneNumber 
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};