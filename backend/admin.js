import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://localhost:27017/vehicle_rental").then(() =>{"✅ Connected to MongoDB Database"});

const userSchema = new mongoose.Schema({
  name: String,
  pass: String,
});

const User = mongoose.model('admin', userSchema,'admin');

app.get('/', async (req, res) => {
  try{
    const users = await User.find({});
    res.json(users);
  } catch (error) {
    res.status(5000).json({ message: error.message });
  }
})

// Login route
app.post('/Adminpanel', async (req, res) => {
  const { name, pass } = req.body;

  try {
    // ✅ `new User.findOne` was wrong → just `await User.findOne`
    const user = await User.findOne({ name, pass });

    if (user) {
      res.json({ success: true });
    } else {
      res.json({ success: false });
    }
  } catch (error) {
    res.status(5000).json({ success: false, message: error.message });
  }
});

app.listen(5000, () => console.log("✅ Server running on port 5000"));
