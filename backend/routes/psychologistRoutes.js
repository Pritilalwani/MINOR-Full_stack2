const express = require('express');
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Psychologist = require('../models/psychologists');
const router = express.Router();

router.get('/psychologists', async (req, res) => {
  const { name } = req.query;

  if (!name) {
    return res.status(400).json({ error: 'Missing psychologist name' });
  }

  try {
    const psychologist = await Psychologist.findOne({ name });

    if (!psychologist) {
      return res.status(404).json({ error: 'Psychologist not found' });
    }

    delete psychologist.password;

    res.status(200).json(psychologist);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.post('/psychologistLogin', async (req, res) => {
  const { identifier, password } = req.body;

  if (!identifier || !password) {
    return res.status(400).json({ error: 'Identifier and password are required' });
  }

  try {
    const searchCriteria = identifier.includes('@')
      ? { 'contactInfo.email': identifier }
      : { name: identifier };

    const psychologist = await Psychologist.findOne(searchCriteria);

    if (psychologist && await bcryptjs.compare(password, psychologist.password)) {
      const token = jwt.sign({ psychologistId: psychologist._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
      res.json({ success: true, token, psychologistId: psychologist._id, psychologistName: psychologist.name }); // Send success status, token, and psychologistId
    } else {
      res.status(401).json({ error: 'Invalid email, name, or password' });
    }
  } catch (error) {
    console.error("Error during login:", error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/psychologists', async (req, res) => {
  try {
    const { password, contactInfo, name, specialties, experience, location, availability, imageUrl, zoomLink, description, timings, fees, education, languagesSpoken } = req.body;

    if (!password) {
      return res.status(400).json({ error: 'Password is required' });
    }

    const existingPsychologist = await Psychologist.findOne({
      $or: [
        { name },
        { 'contactInfo.email': contactInfo.email },
        { 'contactInfo.phone': contactInfo.phone }
      ]
    });

    if (existingPsychologist) {
      return res.status(400).json({ error: 'Psychologist already exists with this name, email, or phone' });
    }

    const hashedPassword = await bcryptjs.hash(password, 10);

    const newPsychologist = new Psychologist({
      contactInfo,
      name,
      specialties,
      experience,
      location,
      availability,
      imageUrl,
      zoomLink,
      description,
      timings,
      fees,
      education,
      languagesSpoken,
      password: hashedPassword,
    });

    await newPsychologist.save();
    res.status(201).json({ message: 'Psychologist created successfully', psychologist: newPsychologist });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
