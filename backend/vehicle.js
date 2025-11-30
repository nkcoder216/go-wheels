import express from "express";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import multer from "multer";
import fs from "fs";
import Booking from "../models/booking.js";
import Vehicle from "../models/vehicle.js";
import cors from "cors";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(cors());

// ensure uploads directory exists
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

// serve uploaded images
app.use("/uploads", express.static(uploadsDir));

// multer storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadsDir),
    filename: (req, file, cb) => {
        const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, `${unique}${path.extname(file.originalname)}`);
    },
});
const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB per file
    fileFilter: (req, file, cb) => {
        if (!file.mimetype.startsWith("image/")) {
            return cb(new Error("Only image files are allowed"));
        }
        cb(null, true);
    },
});

// MongoDB connect
mongoose.connect("mongodb://localhost:27017/vehicle_rental")
    .then(() => console.log("DB connected"))
    .catch(err => console.log(err));

// helper to remove stored files
function removeFiles(paths = []) {
    for (const p of paths) {
        try {
            // remove leading slash if present and join to uploads dir
            const filename = p.replace(/^\/?uploads\/?/, "");
            const full = path.join(uploadsDir, filename);
            if (fs.existsSync(full)) fs.unlinkSync(full);
        } catch (e) {
            console.error("Failed to remove file:", p, e.message);
        }
    }
}

/**
 * POST /api/vehicles
 * Accepts form-data, field name "images" (multiple allowed)
 */
app.post("/api/vehicles", upload.array("images", 6), async (req, res) => {
    try {
        const files = req.files || [];
        const imageFiles = files.filter(f => f.mimetype.startsWith("image/")).slice(0, 6);
        const imagePaths = imageFiles.map(f => `/uploads/${f.filename}`).toString();

        const { name, price, vtype, id } = req.body;

        const vehicle = new Vehicle({
            vid: id,
            vname: name,
            price,
            vtype,
            image: imagePaths,
        });

        await vehicle.save();
        return res.status(201).json(vehicle);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
});

/**
 * GET /api/vehicles
 * List vehicles
 */
app.get("/api/vehicles", async (req, res) => {
    try {
        const vehicles = await Vehicle.find().sort({ createdAt: -1 });
        return res.json(vehicles);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
});

/**
 * PUT /api/vehicles/:id
 * Update vehicle fields and optionally replace images (form-data, field "images")
 */
app.put("/api/vehicles/:id", upload.array("images", 6), async (req, res) => {
    try {
        const id = req.params.id;
        const vehicle = await Vehicle.findById(id);
        if (!vehicle) return res.status(404).json({ error: "Vehicle not found" });

        // update simple fields
        const { name, price, vtype, vid } = req.body;
        if (name !== undefined) vehicle.vname = name;
        if (price !== undefined) vehicle.price = price;
        if (vtype !== undefined) vehicle.vtype = vtype;
        if (vid !== undefined) vehicle.vid = vid;

        // if new images uploaded replace and delete old images
        const files = req.files || [];
        if (files.length > 0) {
            const imageFiles = files.filter(f => f.mimetype.startsWith("image/")).slice(0, 6);
            const imagePaths = imageFiles.map(f => `/uploads/${f.filename}`);

            // remove old stored files
            if (Array.isArray(vehicle.images)) removeFiles(vehicle.images);

            vehicle.images = imagePaths;
        }

        await vehicle.save();
        return res.json(vehicle);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
});

/**
 * DELETE /api/vehicles/:id
 * Remove vehicle and delete uploaded image files
 */
app.delete("/api/vehicles/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const vehicle = await Vehicle.findByIdAndDelete(id);
        if (!vehicle) return res.status(404).json({ error: "Vehicle not found" });

        // remove stored files
        if (Array.isArray(vehicle.images)) removeFiles(vehicle.images);

        return res.json({ success: true, deleted: id });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
});

/**
 * POST /api/bookings
 * Body: { username, vehicleId, startDate, days, location }
 * Creates booking and stores in MongoDB
 */
app.post("/api/bookings", async (req, res) => {
  try {
    const { username, vehicleId, startDate, days, location } = req.body;
    // if (!username || !vehicleId || !startDate || !days || !location) {
    //   return res.status(400).json({ error: "Missing required fields" });
    // }

    const vehicle = await Vehicle.findById(vehicleId);
    // if (!vehicle) return res.status(404).json({ error: "Vehicle not found" });

    const totalPrice = Number(days) * Number(vehicle.price || 0);

    const booking = new Booking({
      username,
      vehicle: vehicle._id,
      vehicleName: vehicle.vname || vehicle.vname || vehicle.name || "Vehicle",
      startDate: new Date(startDate),
      days: Number(days),
      location,
      totalPrice
    });

    await booking.save();
    return res.status(201).json(booking);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
});

/**
 * GET /api/bookings
 * Optional query param: username to filter bookings for a specific user
 * Returns bookings (most recent first) and populates the vehicle reference
 */
app.get("/api/bookings", async (req, res) => {
    try {
        const username = req.query.username;
        const q = {};
        if (username) q.username = username;

        const bookings = await Booking.find(q).sort({ createdAt: -1 }).populate("vehicle");
        return res.json(bookings);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
});

/**
 * GET /api/bookings/:id
 * Return a single booking (populated vehicle) — useful for viewing details
 */
app.get("/api/bookings/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const booking = await Booking.findById(id).populate("vehicle");
        if (!booking) return res.status(404).json({ error: "Booking not found" });
        return res.json(booking);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
});

/**
 * DELETE /api/bookings/:id
 * Optional query param: username - when provided, only allow deletion if it matches booking.username
 */
app.delete('/api/bookings/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const username = req.query.username;

        const booking = await Booking.findById(id);
        if (!booking) return res.status(404).json({ error: 'Booking not found' });

        if (username && booking.username && booking.username !== username) {
            return res.status(403).json({ error: 'Not authorized to delete this booking' });
        }

        await Booking.findByIdAndDelete(id);

        return res.json({ success: true, deleted: id });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
});

app.listen(5100, () => console.log("Server running on 5100"));
