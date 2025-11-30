import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: String,
    password: String,
    fnm: String,
    email: String,
    city: String,
    phone: Number
});

const UserModel = mongoose.model('User', userSchema);

export default UserModel;
