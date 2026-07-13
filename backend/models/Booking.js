const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  user:      { type: mongoose.Schema.Types.ObjectId, ref: 'User',     required: true },
  facility:  { type: mongoose.Schema.Types.ObjectId, ref: 'Facility', required: true },
  date:      { type: String, required: true },
  startTime: { type: String, required: true },
  endTime:   { type: String, required: true },
  status:    { type: String, enum: ['pending','approved','rejected','cancelled'], default: 'pending' },
  purpose:   { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Booking', BookingSchema);