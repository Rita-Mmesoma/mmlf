const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
    fullName: { 
        type: String, 
        required: true 
    },
    email: { 
        type: String, 
        required: true 
    },
    occupation: { 
        type: String, 
        required: false
    },
    phoneNumber: { 
        type: String, 
        required: true 
    }
}, { 
    timestamps: true 
});

module.exports = mongoose.model('Member', memberSchema);