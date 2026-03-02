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