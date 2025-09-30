// Call Notification MS for OTP
async function sendOtp(phone, otp) {
  console.log(`📩 Sending OTP ${otp} to ${phone}`);
  // TODO: integrate with Notification MS / Azure Communication Services
  return true;
}

module.exports = { sendOtp };
