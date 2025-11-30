import express from "express";
import mongoose from 'mongoose';
import connection from "../config/db.js";
import UserModel from "../models/user.js";
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors());

app.post('/register', async (req, res) => {
  const { username, password, fnm, email, city, phone } = req.body;
  const user = await UserModel.find({ username: username });
  if (user.length > 0) {
    return res.send({ m: 'user already exists' })
  } else {
    await UserModel.create({ username: username, password: password, fnm: fnm, email: email, city: city, phone: phone })
    res.send({ m: 'user registered' })
  }



  // console.log(req.body);

});

// simple login route - checks username and password
app.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username) return res.status(400).json({ success: false, message: 'username required' });

    const user = await UserModel.findOne({ username, password });
    if (!user) return res.json({ success: false, message: 'Invalid username or password' });

    return res.json({ success: true, username: user.username });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: err.message });
  }
});



// GET /users - return all registered users
app.get('/users', async (req, res) => {
  try {
    const users = await UserModel.find({});
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

app.listen(5500, () => console.log("Server running on port 5000"));

