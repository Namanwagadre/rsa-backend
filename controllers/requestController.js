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

// Mechanic dwara request accept karna
exports.acceptRequest = async (req, res) => {
  try {
    const { requestId } = req.body;
    const mechanicId = req.user.userId; // Jo mechanic logged in hai

    // Request dhoondo aur usko 'accepted' mark karo, aur mechanic ka naam jod do
    const request = await ServiceRequest.findByIdAndUpdate(
      requestId,
      { status: 'accepted', mechanicId: mechanicId },
      { new: true }
    );

    if (!request) return res.status(404).json({ message: "Request nahi mili" });

    res.status(200).json({ message: "Request accepted successfully!", request });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Nayi API: Mechanic ko uski khud ki 'Accepted' requests dikhana
exports.getMyAcceptedRequests = async (req, res) => {
  try {
    const mechanicId = req.user.userId;

    // Database mein sirf wahi requests dhoondo jo is mechanic ne accept ki hain
    const requests = await ServiceRequest.find({ 
      mechanicId: mechanicId, 
      status: 'accepted' 
    }).populate('vehicleId', 'make model licensePlate');

    res.status(200).json({ requests });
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

// Nayi API: Mechanic ko saari 'pending' (nayi) requests dikhana
exports.getPendingRequests = async (req, res) => {
  try {
    // Sirf wahi requests lao jinka status 'pending' hai
    const requests = await ServiceRequest.find({ status: 'pending' })
      .populate('vehicleId', 'make model licensePlate') // Gaadi ki detail lao
      .populate('customerId', 'name phoneNumber')       // Customer ki detail lao (agar schema me hai)
      .sort({ createdAt: -1 });                         // Sabse nayi request sabse upar

    res.status(200).json({ requests });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Mechanic dwara kaam poora (Complete) karna
exports.completeRequest = async (req, res) => {
  try {
    const { requestId } = req.body;
    const mechanicId = req.user.userId;

    // Request dhoondo aur usko 'completed' mark kar do
    const request = await ServiceRequest.findOneAndUpdate(
      { _id: requestId, mechanicId: mechanicId }, // Sirf wahi request jo is mechanic ne accept ki thi
      { status: 'completed' },
      { new: true }
    );

    if (!request) return res.status(404).json({ message: "Request nahi mili ya aapke paas access nahi hai" });

    res.status(200).json({ message: "Great Job! Request completed successfully.", request });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Customer aur Mechanic dono ki History (Completed jobs) nikalna
exports.getHistory = async (req, res) => {
  try {
    const userId = req.user.userId;

    // Aisi requests dhoondo jiska status 'completed' ho 
    // AUR jisme customer ya mechanic mein se koi ek current user ho
    const history = await ServiceRequest.find({
      status: 'completed',
      $or: [{ customerId: userId }, { mechanicId: userId }]
    })
    .populate('vehicleId', 'make model licensePlate')
    .sort({ updatedAt: -1 }); // Sabse nayi history sabse upar

    res.status(200).json({ history });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Customer ki Live Request Status check karna
exports.getCustomerActiveRequest = async (req, res) => {
  try {
    const userId = req.user.userId;

    // Customer ki wo request dhoondo jo abhi chal rahi hai (pending ya accepted)
    const request = await ServiceRequest.findOne({
      customerId: userId,
      status: { $in: ['pending', 'accepted'] }
    });

    res.status(200).json({ request });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};