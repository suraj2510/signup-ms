// verifyController.js
const { activateUser } = require('../models/userModel');

async function verify(req, res) {
  try {
    const { userId, otp } = req.body;

    if (!userId || !otp) {
      return res.status(400).json({ error: "userId and otp required" });
    }

    // TODO: validate OTP (currently not persisted, just mocked)
    console.log(`✅ OTP ${otp} received for user ${userId}`);

    await activateUser(userId);

    res.json({ message: "User verified and activated." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Verification failed" });
  }
}

module.exports = { verify };

