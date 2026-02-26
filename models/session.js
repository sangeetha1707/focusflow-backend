const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema({
  taskName: {
    type: String,
    required: true
  },
  duration: {
    type: Number,
    default: 25
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Session", sessionSchema);