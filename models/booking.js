import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  username: { type: String, required: true }, // store username for identification
  user: { type: String }, // legacy / optional (keeps older code working)
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle", required: true },
  vehicleName: String,
  startDate: { type: Date, required: true },
  days: { type: Number, required: true },
  location: { type: String, required: true },
  totalPrice: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Booking", bookingSchema);