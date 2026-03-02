const mongoose = require('mongoose');

const serviceRequestSchema = new mongoose.Schema({
  customerId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  mechanicId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    default: null // Shuru mein koi mechanic assign nahi hoga
  },
  vehicleId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Vehicle', 
    required: true 
  },
  serviceType: { 
    type: String, 
    enum: ['Towing', 'Flat Tire', 'Battery Jump-start', 'Fuel Delivery', 'Breakdown Repair'], 
    required: true 
  },
  status: { 
    type: String, 
    enum: ['pending', 'accepted', 'en_route', 'completed', 'cancelled'], 
    default: 'pending' 
  },
  // GPS Location ke liye GeoJSON format
  breakdownLocation: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true } // [longitude, latitude]
  }
}, { timestamps: true });

// Location ke basis par search fast karne ke liye index
serviceRequestSchema.index({ breakdownLocation: "2dsphere" });

module.exports = mongoose.model('ServiceRequest', serviceRequestSchema);