const mongoose = require('mongoose');

const admissionSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Patient',
      required: true
    },
    assignedDoctor: {
      type: String,
      trim: true,
      default: ''
    },
    reason: {
      type: String,
      trim: true,
      required: true
    },
    admissionDate: {
      type: Date,
      default: Date.now
    },
    dischargeDate: {
      type: Date,
      default: null
    },
    status: {
      type: String,
      enum: ['Admitted', 'Discharged'],
      default: 'Admitted'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Admission', admissionSchema);