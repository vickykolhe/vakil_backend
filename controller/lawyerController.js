const Lawyer = require("../model/Lawyer");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;

// Lawyer Signup
exports.registerLawyer = async (req, res) => {
  try {
    const { councilId, contactNumber, password, confirmPassword } = req.body;

    // Validation
    if (!councilId || !contactNumber || !password || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    // Check if lawyer exists
    const existingLawyer = await Lawyer.findOne({ councilId });
    if (existingLawyer) {
      return res.status(400).json({ message: "Lawyer already registered" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save lawyer
    const lawyer = new Lawyer({
      councilId,
      contactNumber,
      password: hashedPassword,
    });

    await lawyer.save();

    res.status(201).json({ message: "Lawyer registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Lawyer Login
exports.loginLawyer = async (req, res) => {
  try {
    const { councilId, password } = req.body;

    if (!councilId || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const lawyer = await Lawyer.findOne({ councilId });
    if (!lawyer) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, lawyer.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Create JWT token
    const token = jwt.sign({ id: lawyer._id, role: "lawyer" }, JWT_SECRET, {
      expiresIn: "1d",
    });

    res.status(200).json({
      message: "Login successful",
      token,
      lawyer: {
        councilId: lawyer.councilId,
        contactNumber: lawyer.contactNumber,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
