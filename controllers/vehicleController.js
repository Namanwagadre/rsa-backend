const Vehicle = require('../models/Vehicle');

// Gaadi add karne ka function
exports.addVehicle = async (req, res) => {
  try {
    const { make, model, year, licensePlate } = req.body;

    // req.user humein middleware (security guard) se mila hai
    const newVehicle = new Vehicle({
      userId: req.user.userId,
      make,
      model,
      year,
      licensePlate
    });

    await newVehicle.save();
    res.status(201).json({ message: "Vehicle added successfully!", vehicle: newVehicle });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Nayi API: Customer ki saari gaadiyan fetch karna
exports.getMyVehicles = async (req, res) => {
  try {
    // req.user.userId humein authMiddleware se milta hai
    const userId = req.user.userId;

    // Database mein is user ki saari gaadiyan dhoondho
    // (Dhyan dein ki aapke model ka naam Vehicle ho)
    const Vehicle = require('../models/Vehicle'); // Agar upar require kiya hua hai, toh is line ko hata sakte hain
    const vehicles = await Vehicle.find({ userId: userId });

    // Frontend ko gaadiyan bhej do
    res.status(200).json({ vehicles });
    
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};