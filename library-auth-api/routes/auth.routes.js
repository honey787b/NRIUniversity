const express = require("express");
const router = express.Router();
const User = require("../model/user.model"); // adjust path if needed
const bcrypt = require("bcrypt");

// Register route
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).send("Name, email, and password are required");
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).send("User already exists with this email");
    }

    // Hash password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    res.status(201).send(`User ${name} registered successfully`);
  } catch (err) {
    res.status(500).send("Error registering user: " + err.message);
  }
});

module.exports = router;
