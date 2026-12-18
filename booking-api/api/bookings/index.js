import express from 'express';
import { bookingData } from './bookingData';

const router = express.Router();

// Get all bookings
router.get('/', (req, res) => {
    res.json(bookingData);
});

// Get booking details
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const booking = bookingData.bookings.find(booking => booking.id === id);

    if (!booking) {
        return res.status(404).json({ status: 404, message: 'Booking not found' });
    }

    return res.status(200).json(booking);
});


export default router;
