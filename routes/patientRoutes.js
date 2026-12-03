const express = require('express');
const mongoose = require('mongoose');
const Patient = require('../models/patient');
const authenticate = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);

router.post('/', async (req, res) => {
  try {
    const patient = await Patient.create(req.body);
    return res.status(201).json(patient);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }

    console.error('Creating patient failed:', error.message);
    return res.status(500).json({ message: 'Could not create the patient.' });
  }
});

router.get('/', async (req, res) => {
  try {
    const patients = await Patient.find().sort({ createdAt: -1 });
    return res.json(patients);
  } catch (error) {
    console.error('Loading patients failed:', error.message);
    return res.status(500).json({ message: 'Could not load patients.' });
  }
});

router.get('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Patient ID is not valid.' });
  }

  try {
    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found.' });
    }

    return res.json(patient);
  } catch (error) {
    console.error('Loading patient failed:', error.message);
    return res.status(500).json({ message: 'Could not load the patient.' });
  }
});

router.put('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Patient ID is not valid.' });
  }

  try {
    const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found.' });
    }

    return res.json(patient);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }

    console.error('Updating patient failed:', error.message);
    return res.status(500).json({ message: 'Could not update the patient.' });
  }
});

router.delete('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Patient ID is not valid.' });
  }

  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found.' });
    }

    return res.json({ message: 'Patient deleted.' });
  } catch (error) {
    console.error('Deleting patient failed:', error.message);
    return res.status(500).json({ message: 'Could not delete the patient.' });
  }
});

module.exports = router;
