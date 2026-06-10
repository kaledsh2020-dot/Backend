const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",       // علاقة مع User
    required: true,
  },
  service: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Service",    // علاقة مع Service
    required: true,
  },
  date:   { type: Date,   required: true },
  time:   { type: String, required: true },
  status: {
    type: String,
    enum: ["pending", "approved", "cancelled"],
    default: "pending",
  },
  notes:  { type: String },
}, { timestamps: true });

module.exports = mongoose.model("Appointment", appointmentSchema);