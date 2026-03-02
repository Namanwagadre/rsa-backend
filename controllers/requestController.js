const ServiceRequest = require('../models/ServiceRequest');

// Nayi help request banane ka function
exports.createRequest = async (req, res) => {
  try {
    const { vehicleId, serviceType, longitude, latitude } = req.body;

    // Nayi request create karna
    const newRequest = new ServiceRequest({
      customerId: req.user.userId, // Security guard (middleware) se mila
      vehicleId,
      serviceType,
      breakdownLocation: {
        type: "Point",
        coordinates: [longitude, latitude]
      }
    });

    await newRequest.save();
    
    res.status(201).json({ 
      message: "Emergency request sent successfully!", 
      request: newRequest 
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Nayi API: Mechanic dwara request accept karna
exports.acceptRequest = async (req, res) => {
  try {
    const { requestId } = req.body;

    // Security check: Sirf mechanic hi request accept kar sakta hai
    if (req.user.role !== 'mechanic') {
      return res.status(403).json({ message: "Access denied! Only mechanics can accept requests." });
    }

    // Database mein us request ko dhundhna
    const request = await ServiceRequest.findById(requestId);

    if (!request) {
      return res.status(404).json({ message: "Request not found!" });
    }

    // Check karna ki request pehle se kisi ne accept toh nahi kar li
    if (request.status !== 'pending') {
      return res.status(400).json({ message: "This request is already accepted or cancelled." });
    }

    // Request ka status aur mechanic ki ID update karna
    request.status = 'accepted';
    request.mechanicId = req.user.userId; // Login kiye hue mechanic ki ID
    
    await request.save();

    res.status(200).json({ message: "Request accepted successfully!", request });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Nayi API: Mechanic dwara kaam poora (complete) karna
exports.completeRequest = async (req, res) => {
  try {
    const { requestId } = req.body;

    // Security check: Sirf mechanic hi ise complete kar sakta hai
    if (req.user.role !== 'mechanic') {
      return res.status(403).json({ message: "Access denied! Only mechanics can complete requests." });
    }

    // Database mein request dhundhna
    const request = await ServiceRequest.findById(requestId);

    if (!request) {
      return res.status(404).json({ message: "Request not found!" });
    }

    // Check karna ki request pehle 'accepted' status mein hai ya nahi
    if (request.status !== 'accepted') {
      return res.status(400).json({ message: "You can only complete a request that is currently accepted." });
    }

    // Check karna ki ye wahi mechanic hai jisne request accept ki thi
    if (request.mechanicId.toString() !== req.user.userId) {
      return res.status(403).json({ message: "You are not authorized to complete someone else's request." });
    }

    // Status ko update karna
    request.status = 'completed';
    
    await request.save();

    res.status(200).json({ message: "Service completed successfully!", request });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
// Nayi API: Apni purani aur current requests dekhna (History)
exports.getMyRequests = async (req, res) => {
  try {
    let requests;

    if (req.user.role === 'customer') {
      // Agar user customer hai, toh uski banayi hui sari requests lao
      requests = await ServiceRequest.find({ customerId: req.user.userId })
        .populate('vehicleId', 'make model licensePlate') // Gaadi ki details laao
        .populate('mechanicId', 'name phoneNumber')       // Mechanic ka naam/number laao
        .sort({ createdAt: -1 });                         // Nayi request sabse upar (descending)
        
    } else if (req.user.role === 'mechanic') {
      // Agar user mechanic hai, toh usne jo requests accept ki hain wo lao
      requests = await ServiceRequest.find({ mechanicId: req.user.userId })
        .populate('vehicleId', 'make model licensePlate')
        .populate('customerId', 'name phoneNumber')       // Customer ka naam/number laao
        .sort({ createdAt: -1 });
    }

    res.status(200).json({
      message: "History fetched successfully!",
      count: requests.length,
      requests
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};