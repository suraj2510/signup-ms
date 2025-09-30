// signupController.js
const { provisionUser } = require('../services/userService');
const { sendOtp } = require('../services/notificationService');
const { generateOtp } = require('../utils/otpHelper');

async function signup(req, res) {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const accessToken = process.env.AZURE_GRAPH_TOKEN; // TODO: fetch dynamically

    const { user, metadata } = await provisionUser(accessToken, { name, email, phone, password });

    // Generate and send OTP
    const otp = generateOtp();
    await sendOtp(phone, otp);

    res.status(201).json({
      message: "Signup initiated. Please verify OTP.",
      userId: user.id,
      status: metadata.status
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Signup failed" });
  }
}

module.exports = { signup };
