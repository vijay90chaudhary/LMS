const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema({
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book" },
  memberId: { type: mongoose.Schema.Types.ObjectId, ref: "Member" },
  issueDate: Date,
  dueDate: Date,
  returnDate: Date,
  fine: { type: Number, default: 0 }
});

module.exports = mongoose.model("Issue", issueSchema);
