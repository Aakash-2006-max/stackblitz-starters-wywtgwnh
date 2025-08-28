require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const uri = process.env.MONGO_URI;

if (!uri) {
  console.error("MONGO_URI is not set in .env");
  process.exit(1);
}

mongoose
  .connect(uri, {
    
  })
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err.message);
   
  });


app.get("/health", (req, res) => {

  const states = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
    99: "uninitialized"
  };
  return res.json({
    server: "ok",
    db: states[mongoose.connection.readyState] || "unknown"
  });
});

app.get("/", (_req, res) => {
  res.send("Inventory Backend is running.");
});


app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

process.on("SIGINT", async () => {
  await mongoose.connection.close();
  console.log("MongoDB connection closed. Exiting...");
  process.exit(0);
});
