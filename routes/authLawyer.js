const express = require("express");
const router = express.Router();
const {
  registerLawyer,
  loginLawyer,
} = require("../controller/lawyerController");

// Signup route
router.post("/signup", registerLawyer);

// Login route
router.post("/login", loginLawyer);

module.exports = router;
