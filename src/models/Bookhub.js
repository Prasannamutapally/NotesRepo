const mongoose = require("mongoose");

const BookhubSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Bookhub", BookhubSchema);
