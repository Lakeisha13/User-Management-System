const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 3,
    index: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    match: /.+\@.+\..+/
  },
  age: {
    type: Number,
    min: 0,
    max: 120
  },
  hobbies: [String],
  bio: String,
  userId: {
    type: String,
    unique: true
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 3600   // TTL index (1 hour)
  }
});

// 🔥 Indexes
userSchema.index({ email: 1, age: 1 });     // compound
userSchema.index({ hobbies: 1 });           // multikey
userSchema.index({ bio: "text" });          // text
userSchema.index({ userId: "hashed" });     // hashed

module.exports = mongoose.model("User", userSchema);