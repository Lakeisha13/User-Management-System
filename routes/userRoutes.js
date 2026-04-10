console.log("ROUTES FILE LOADED 🔥");
const express = require("express");
const router = express.Router();
const User = require("../models/User");


// 🔍 INDEX TEST ROUTE (ONLY ONE)
router.get("/index-test", async (req, res) => {
  try {
    const result = await User.find({ name: "jane Grey" }) // use existing name
      .explain("executionStats");

    res.json(result);
  } catch (err) {
    res.status(500).json(err);
  }
});

// CREATE
router.post("/", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.json(user);
  } catch (err) {
    res.status(400).json(err);
  }
});

// GET (with filtering + search + pagination)
router.get("/", async (req, res) => {
  try {
    const { name, email, age, page = 1, limit = 5, search, hobby } = req.query;

    let query = {};

    if (name) query.name = new RegExp(name, "i");
    if (email) query.email = email;
    if (age) query.age = age;
    if (search) query.$text = { $search: search };
    if (hobby) query.hobbies = hobby;

    const users = await User.find(query)
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    res.json(users);
  } catch (err) {
    res.status(500).json(err);
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json(err);
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;