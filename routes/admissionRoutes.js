const express = require('express');
const mongoose = require('mongoose');
const Admission = require('../models/Admission');
const Patient = require('../models/patient');
const authenticate = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);

router.post('/', async (req, res) => {
  try {
    const { patientId, reason, assignedDoctor } = req.body;

    if (!patientId || !reason) {
      return res.status(400).json({ message: 'Patient ID and reason are required.' });
    }

    if (!mongoose.isValidObjectId(patientId)) {
      return res.status(400).json({ message: 'Patient ID is not valid.' });
    }

    const patient = await Patient.findById(patientId);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found.' });
    }

    const admission = await Admission.create({
      patient: patientId,
      reason,
      assignedDoctor
    });

    return res.status(201).json(admission);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }

    console.error('Creating admission failed:', error.message);
    return res.status(500).json({ message: 'Could not create the admission.' });
  }
});

router.get('/', async (req, res) => {
  try {
    const admissions = await Admission.find()
      .populate('patient', 'fullName phone')
      .sort({ createdAt: -1 });
    return res.json(admissions);
  } catch (error) {
    console.error('Loading admissions failed:', error.message);
    return res.status(500).json({ message: 'Could not load admissions.' });
  }
});

router.patch('/:id/doctor', async (req, res) => {
  const { assignedDoctor } = req.body;

  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Admission ID is not valid.' });
  }

  if (typeof assignedDoctor !== 'string' || !assignedDoctor.trim()) {
    return res.status(400).json({ message: 'Assigned doctor name is required.' });
  }

  try {
    const admission = await Admission.findByIdAndUpdate(
      req.params.id,
      { assignedDoctor: assignedDoctor.trim() },
      { new: true, runValidators: true }
    );

    if (!admission) {
      return res.status(404).json({ message: 'Admission not found.' });
    }

    return res.json(admission);
  } catch (error) {
    console.error('Assigning doctor failed:', error.message);
    return res.status(500).json({ message: 'Could not assign the doctor.' });
  }
});

router.patch('/:id/discharge', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Admission ID is not valid.' });
  }

  try {
    const admission = await Admission.findById(req.params.id);

    if (!admission) {
      return res.status(404).json({ message: 'Admission not found.' });
    }

    if (admission.status === 'Discharged') {
      return res.status(400).json({ message: 'This patient has already been discharged.' });
    }

    admission.status = 'Discharged';
    admission.dischargeDate = new Date();
    await admission.save();

    return res.json(admission);
  } catch (error) {
    console.error('Discharging patient failed:', error.message);
    return res.status(500).json({ message: 'Could not discharge the patient.' });
  }
});

module.exports = router;
