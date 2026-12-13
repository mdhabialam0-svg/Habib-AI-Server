
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Habib AI Story Studio Server Online!");
});

app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Habib AI Server Online"
  });
});

app.post("/generate", (req, res) => {
  res.json({
    success: true,
    message: "Server connected successfully",
    received: req.body
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Habib AI Server Started");
});
