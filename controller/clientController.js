const Client = require("../model/Client");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;

// Client Signup
exports.registerClient = async (req, res) => {
  try {
    const { aadharNumber, contactNumber, password, confirmPassword } = req.body;

    // Validation
    if (!aadharNumber || !contactNumber || !password || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    // Check if client already exists
    const existingClient = await Client.findOne({ aadharNumber });
    if (existingClient) {
      return res.status(400).json({ message: "Client already registered" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save client
    const client = new Client({
      aadharNumber,
      contactNumber,
      password: hashedPassword,
    });

    await client.save();

    res.status(201).json({ message: "Client registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Client Login
exports.loginClient = async (req, res) => {
  try {
    const { aadharNumber, password } = req.body;

    if (!aadharNumber || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const client = await Client.findOne({ aadharNumber });
    if (!client) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, client.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Create JWT token
    const token = jwt.sign({ id: client._id, role: "client" }, JWT_SECRET, {
      expiresIn: "1d",
    });

    res.status(200).json({
      message: "Login successful",
      token,
      client: {
        aadharNumber: client.aadharNumber,
        contactNumber: client.contactNumber,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
