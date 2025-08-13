const mongoose = require('mongoose');

const psychologistsSchema = new mongoose.Schema({
  name: { type: String, required: true },
  password: { type: String, required: true },
  specialties: { type: [String], required: true },
  experience: { type: Number, required: true },
  location: { type: String, required: true },
  contactInfo: {
    phone: { type: String, required: true },
    email: { type: String, required: true },
  },
  availability: { type: [String], required: true },
  rating: { type: Number, min: 1, max: 5, default: 5, required: true },
  imageUrl: { type: String, required: false },
  description: { type: String, required: false },
  timings: {
    type: Map,
    of: String,
    required: true,
  },
  fees: { type: Number, required: false },
  education: { type: String, required: false },
  languagesSpoken: { type: [String], required: false },
  zoomLink: { type: String, required: false },
});

module.exports = mongoose.model('Psychologist', psychologistsSchema);
