import express from 'express';
import Booking from './bookingModel';
import asyncHandler from 'express-async-handler';

//MAKE SURE THIS IS ABOVE EVERYTHING , CRASHES OTHERWISE....
const router = express.Router();



// create a booking
router.post('/', asyncHandler(async (req, res) => {
    const booking = await Booking(req.body).save();
    res.status(201).json(booking);
}));





// Get all bookings
router.get("/", async (req, res) => {
  const bookings = await Booking.find().populate("userId", "username");
  res.status(200).json(bookings);
});



// Update a booking
router.put('/:id', async (req, res) => {
    const { _id, created_at, updated_at, ...updates } = req.body;

    const result = await Booking.updateOne(
        { _id: req.params.id },
        {
            $set: {
                ...updates,
                updated_at: new Date().toISOString()
            }
        }
    );

    if (result.matchedCount) {
        res.status(200).json({ code: 200, msg: 'Booking updated successfully' });
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find booking' });
    }
});

// Delete a booking
router.delete('/:id', async (req, res) => {
    const result = await Booking.deleteOne({ _id: req.params.id });

    if (result.deletedCount) {
        res.status(204).send();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find booking' });
    }
});

// Get a user's bookings
router.get("/user/:uid", async (req, res) => {
  const bookings = await Booking.find({ userId: req.params.uid })
    .populate("userId", "username");

  res.status(200).json(bookings);
});


export default router;

