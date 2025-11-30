import mongoose from "mongoose";

const VehicleSchema = new mongoose.Schema({
    image: String,  // store image URL or filename
    vid: Number,
    vname: String,
    vtype: String,
    price: Number
});

export default mongoose.model("Vehicle", VehicleSchema);
