const User = require('../models/UserModel');

// 1. Mechanic ki live location update karne ki API
exports.updateLocation = async (req, res) => {
  try {
    const { longitude, latitude, isOnline } = req.body;

    // Security check: Sirf 'mechanic' hi apni location update kar sakta hai
    if (req.user.role !== 'mechanic') {
      return res.status(403).json({ message: "Access denied! Only mechanics can do this." });
    }

    // Database mein mechanic ki location aur online status update karna
    const mechanic = await User.findByIdAndUpdate(
      req.user.userId,
      {
        "mechanicProfile.currentLocation.type": "Point",
        "mechanicProfile.currentLocation.coordinates": [longitude, latitude],
        "mechanicProfile.isOnline": isOnline !== undefined ? isOnline : true
      },
      { new: true } // Ye batata hai ki update hone ke baad naya data return karo
    );

    res.status(200).json({ message: "Location updated successfully!", mechanic });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// 2. Customer ke aas-paas wale mechanics dhundhne ki API
exports.findNearbyMechanics = async (req, res) => {
  try {
    // Customer apni location bhejega aur maxDistance (jaise 10000 meters = 10km)
    const { longitude, latitude, maxDistance = 10000 } = req.body; 

    // MongoDB ka Magic: $near query jo aas-paas ke logo ko dhundhti hai
    const nearbyMechanics = await User.find({
      role: 'mechanic',
      "mechanicProfile.isOnline": true, // Sirf unhe dhundho jo Online hain
      "mechanicProfile.currentLocation": {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [longitude, latitude]
          },
          $maxDistance: maxDistance // 10 KM ke andar
        }
      }
    });

    res.status(200).json({ 
      message: "Nearby mechanics found!", 
      count: nearbyMechanics.length, 
      mechanics: nearbyMechanics 
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};