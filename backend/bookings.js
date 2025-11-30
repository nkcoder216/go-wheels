import express from 'express';
import mongoose from 'mongoose';

const router = express.Router();

// Booking schema
const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'admin' },
  vehicleId: String,
  bookingDate: Date,
  status: String,
});

const Booking = mongoose.model('Booking', bookingSchema);

// Fetch bookings for a particular user
router.get('/user/:userId', async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.params.userId });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;