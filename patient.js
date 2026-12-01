const mongoose = require("mongoose");

// Create Patient Schema
const patientSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    age: {
        type: Number,
        required: true
    },

    gender: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    address: {
        type: String
    },

    disease: {
        type: String
    }

});

// Create Patient Model
const Patient = mongoose.model("Patient", patientSchema);

// Export Model
module.exports = Patient;