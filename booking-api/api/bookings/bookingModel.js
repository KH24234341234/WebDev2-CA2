import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const BookingSchema = new Schema({
  customerName: String,
  service: String,
  date: Date,
  time: String,
  status: { type: String, enum: ['confirmed', 'pending', 'cancelled'] },
  created_at: Date,
  updated_at: Date
});

export default mongoose.model('Booking', BookingSchema);
