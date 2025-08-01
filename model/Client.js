const mongoose = require("mongoose");

const clientSchema = new mongoose.Schema({
  aadharNumber: { type: String, required: true, unique: true },
  contactNumber: { type: String, required: true },
  password: { type: String, required: true },
});

module.exports = mongoose.model("Client", clientSchema);
