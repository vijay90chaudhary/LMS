const express = require("express");
const router = express.Router();
const Member = require("../models/Member");


router.post("/", async (req, res) => {
  const member = await Member.create(req.body);
  res.json(member);
});


router.get("/", async (req, res) => {
  const members = await Member.find();
  res.json(members);
});

module.exports = router;
