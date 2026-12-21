import express from 'express';
import Booking from './bookingModel';

const router = express.Router();

// Get all bookings
router.get('/', async (req, res) => {
    const bookings = await Booking.find();
    res.status(200).json(bookings);
});

// Create a booking
router.post('/', async (req, res) => {
    const now = new Date().toISOString();

    const booking = await Booking({
        ...req.body,
        created_at: now,
        updated_at: now
    }).save();

    res.status(201).json(booking);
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

export default router;

