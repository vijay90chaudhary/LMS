const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  membershipType: String,
  status: { type: String, default: "Active" }
}, { timestamps: true });

module.exports = mongoose.model("Member", memberSchema);
    