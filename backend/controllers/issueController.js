const Issue = require("../models/Issue");
const Book = require("../models/Book");

// ISSUE BOOK
exports.issueBook = async (req, res) => {
  const { bookId, memberId } = req.body;

  const book = await Book.findById(bookId);
  if (book.quantity <= 0)
    return res.status(400).json({ msg: "Book not available" });

  book.quantity -= 1;
  await book.save();

  const issue = await Issue.create({
    bookId,
    memberId,
    issueDate: new Date(),
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  });

  res.json(issue);
};

// RETURN BOOK
exports.returnBook = async (req, res) => {
  const { issueId } = req.body;

  const issue = await Issue.findById(issueId);
  if (!issue) return res.status(404).json({ msg: "Issue not found" });

  const returnDate = new Date();
  issue.returnDate = returnDate;

  if (returnDate > issue.dueDate) {
    const diff = Math.ceil(
      (returnDate - issue.dueDate) / (1000 * 60 * 60 * 24)
    );
    issue.fine = diff * 10;
  }

  await issue.save();

  const book = await Book.findById(issue.bookId);
  book.quantity += 1;
  await book.save();

  res.json({ msg: "Book Returned", fine: issue.fine });
};

// OVERDUE
exports.getOverdue = async (req, res) => {
  const today = new Date();
  const overdue = await Issue.find({
    returnDate: null,
    dueDate: { $lt: today }
  });

  res.json(overdue);
};

// LEDGER
exports.getLedger = async (req, res) => {
  const ledger = await Issue.find().sort({ issueDate: -1 });
  res.json(ledger);
};
