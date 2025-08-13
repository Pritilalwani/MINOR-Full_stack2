const express = require('express');
const Appointment = require('../models/appointment');
const Psychologist = require('../models/psychologists');
const User = require('../models/user');

const router = express.Router();

router.post('/appointments', async (req, res) => {
  const { userId, psychologistName, psychologistId, date, time, comments, mode } = req.body;

  if (!userId || !psychologistName || !psychologistId || !date || !time || !mode) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  try {
    const user = await User.findById(userId);
    const psychologist = await Psychologist.findById(psychologistId);

    if (!user || !psychologist) {
      return res.status(404).json({ message: 'User or Psychologist not found.' });
    }

    const existingAppointment = await Appointment.findOne({
      userId,
      psychologistId,
      date,
      time
    });

    if (existingAppointment) {
      return res.status(400).json({ message: 'Appointment already exists for this time.' });
    }

    const newAppointment = new Appointment({
      userId,
      psychologistName,
      psychologistId,
      date,
      time,
      comments,
      mode,
    });

    const savedAppointment = await newAppointment.save();

    await savedAppointment.populate('psychologistId');

    res.status(201).json({ message: 'Appointment booked successfully!', appointment: savedAppointment });
  } catch (error) {
    console.error('Error creating appointment:', error);

    res.status(500).json({ message: 'Error booking the appointment. Please try again.' });
  }
});

router.get('/appointments', async (req, res) => {
  const { psychologistId } = req.query;

  try {
      if (!psychologistId) {
          return res.status(400).json({ error: 'Psychologist ID is required' });
      }

      const appointments = await Appointment.find({ psychologistId });

      if (!appointments || appointments.length === 0) {
          return res.status(404).json({ error: 'No appointments found' });
      }

      res.json({ appointments });
  } catch (err) {
      console.error('Error fetching appointments:', err);
      res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
