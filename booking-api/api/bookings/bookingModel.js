import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const BookingSchema = new Schema({
  //customer name and status are required
  customerName: { type: String, required: true },
  service: String,
  date: Date,
  time: String,
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    required: true
  },
  status: { type: String, enum: ['confirmed', 'pending', 'cancelled'] },
  created_at: Date,
  updated_at: Date,
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
},
});

const dateValidator = (date) => {
  return date > new Date();
};

BookingSchema.path('date').validate(
  dateValidator,
  'Booking date must be in the future'
);


export default mongoose.model('Booking', BookingSchema);

