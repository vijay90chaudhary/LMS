const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  quantity: {
    type: Number,
    required: true,
    default: 1
  }
});

module.exports = mongoose.model("Book", bookSchema);
