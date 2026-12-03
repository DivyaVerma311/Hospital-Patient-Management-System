const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
    {
        fullName: { type: String, required: true, trim: true },
        age: { type: Number, required: true, min: 0 },
        gender: { type: String, required: true, trim: true },
        phone: { type: String, required: true, trim: true },
        address: { type: String, trim: true, default: "" },
        medicalCondition: { type: String, trim: true, default: "" }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Patient", patientSchema);