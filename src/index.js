require("dotenv").config(); // load .env first
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const notesRouter = require("./routes/bookhub");

const app = express();

// Middlewares
app.use(cors({ origin: "*" })); // in prod, set your frontend URL here
app.use(express.json()); // parse JSON bodies

// Healthcheck
app.get("/health", (req, res) => res.json({ ok: true }));

// Routes
app.use("/notes", notesRouter);

// Mongo & Server startup
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("❌ MONGO_URI missing in .env");
  process.exit(1);
}

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => {
      console.log(`🚀 Server listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Mongo connection error:", err);
    process.exit(1);
  });
