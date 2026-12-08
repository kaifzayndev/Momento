const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

router.get("/", (request, response) => {
  const dbStates = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  };

  response.status(200).json({
    success: true,
    message: "Momento API is running",
    database: dbStates[mongoose.connection.readyState] || "unknown",
  });
});

module.exports = router;
