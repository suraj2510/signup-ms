// Provision user in AD B2C + store metadata
const { getGraphClient } = require('../config/azure');
const { createUserMetadata } = require('../models/userModel');

async function provisionUser(accessToken, { name, email, phone, password }) {
  const client = getGraphClient(accessToken);

  // Create user in AD B2C
  const user = await client.api('/users').post({
    accountEnabled: false, // Disabled until verified
    displayName: name,
    mailNickname: email.split('@')[0],
    userPrincipalName: email,
    passwordProfile: {
      forceChangePasswordNextSignIn: false,
      password,
    },
    extension_verified: false,
  });

  // Store in DB
  const metadata = await createUserMetadata(user.id, email, phone);

  return { user, metadata };
}

module.exports = { provisionUser };
