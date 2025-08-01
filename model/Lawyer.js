const mongoose = require("mongoose");

const lawyerSchema = new mongoose.Schema({
  councilId: { type: String, required: true, unique: true },
  contactNumber: { type: String, required: true },
  password: { type: String, required: true },
});

module.exports = mongoose.model("Lawyer", lawyerSchema);
