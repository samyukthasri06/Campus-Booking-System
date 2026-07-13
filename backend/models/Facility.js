const mongoose = require('mongoose');

const FacilitySchema = new mongoose.Schema({
  name:        { type: String, required: true },
  type:        { type: String, required: true },
  location:    { type: String, required: true },
  capacity:    { type: Number, required: true },
  isAvailable: { type: Boolean, default: true },
  description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Facility', FacilitySchema);