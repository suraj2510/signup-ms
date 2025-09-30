// Azure AD B2C + Graph API client setup
const { Client } = require('@microsoft/microsoft-graph-client');
require('isomorphic-fetch');

function getGraphClient(accessToken) {
  return Client.init({
    authProvider: (done) => {
      done(null, accessToken);
    },
  });
}

module.exports = { getGraphClient };
