const mongoose = require('mongoose');

const  userSchema  = new mongoose.Schema({
    name:{
        type:String,
        required: true
    },
    phoneNumber: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        unique: true
    },
    role: {
        type: String,
        enum: ['customer','mechanic', 'admin'],
        default: 'customer'
    },


    mechanicProfile: {
    isOnline: { type: Boolean, default: false },
    currentLocation: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: [0, 0] } // [longitude, latitude]
    }
  }
    //machanics
    // machanicProfile: {
    //     isVerified: {type:Boolean, default: false},
    //     isOnline: {type: Boolean, deafault: false},

    //     //location tracking ke liye geoJSON
    //     currentLocation: {
    //         type: {type: String, enum: ['point'], default: 'point'},
    //         coordinates: {type: [Number], default: [0,0]} //[longitude, latitude]
    //     }
    // }
},{timestamps: true});

userSchema.index({'mechanicProfile.currentLocation': '2dsphere'});


module.exports = mongoose.model('User', userSchema);