const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/books", require("./routes/bookRoutes"));
app.use("/api/members", require("./routes/memberRoutes"));
app.use("/api/issues", require("./routes/issueRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));


app.get("/", (req, res) => {
  res.send("Library Management Backend Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});


