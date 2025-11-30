import express from "express";
import Vehicle from "../models/vehicle.js";

const router = express.Router();

// GET all vehicles
router.get("/vehicles", async (req, res) => {
    try {
        const data = await Vehicle.find();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: "Error fetching vehicles" });
    }
});

export default router;
