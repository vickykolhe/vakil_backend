const express = require("express");
const router = express.Router();
const {
  registerClient,
  loginClient,
} = require("../controller/clientController");

// Signup route
router.post("/signup", registerClient);

// Login route
router.post("/login", loginClient);

module.exports = router;
