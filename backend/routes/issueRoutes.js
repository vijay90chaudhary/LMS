const express = require("express");
const router = express.Router();

const {
  issueBook,
  returnBook,
  getOverdue,
  getLedger
} = require("../controllers/issueController");

router.post("/issue", issueBook);
router.post("/return", returnBook);
router.get("/overdue", getOverdue);
router.get("/ledger", getLedger);

module.exports = router;
