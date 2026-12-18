const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));
const port = 5000;

// Home route
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/mydatabase")
  .then(() => {
    console.log("MongoDB is connected");

    const Schema = mongoose.Schema;
    const dataSchema = new Schema({ name: String, email: String });

    const Data = mongoose.model("data", dataSchema);

    app.post("/submit", (req, res) => {
      const { name, email } = req.body;
      const newData = new Data({ name, email });
      newData.save();
      res.send("data sent successfully");
    });

    // Start server after successful DB connection
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error);
  });
