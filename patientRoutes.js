const express = require("express");
const router = express.Router();

const Patient = require("../models/Patient");
router.post("/add", async (req, res) => {

    try {
        const patient = new Patient(req.body);

        await patient.save();

        res.send("Patient added successfully");

    } catch (error) {
        res.status(500).send(error.message);
    }

});
router.get("/all", async (req, res) => {

    try {
        const patients = await Patient.find();

        res.json(patients);

    } catch (error) {
        res.status(500).send(error.message);
    }

});
router.put("/update/:id", async (req, res) => {

    try {
        const patient = await Patient.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!patient) {
            return res.status(404).send("Patient not found");
        }

        res.json(patient);

    } catch (error) {
        res.status(500).send(error.message);
    }

});
router.delete("/delete/:id", async (req, res) => {

    try {
        const patient = await Patient.findByIdAndDelete(
            req.params.id
        );

        if (!patient) {
            return res.status(404).send("Patient not found");
        }

        res.send("Patient deleted successfully");

    } catch (error) {
        res.status(500).send(error.message);
    }

});

module.exports = router;