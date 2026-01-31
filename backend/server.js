const express = require("express");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://mongo:27017/saasdb")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.use("/api/auth", authRoutes);

app.listen(3001, () => {
  console.log("Backend running on 3001");
});
const authMiddleware = require("./middleware/authMiddleware");

app.get("/api/dashboard", authMiddleware, (req, res) => {
  res.json({ message: "Welcome to protected dashboard" });
});

