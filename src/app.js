// Express app setup
const express = require('express');
const bodyParser = require('body-parser');
const signupRoutes = require('./routes/signupRoutes');
const verifyRoutes = require('./routes/verifyRoutes');

const app = express();
app.use(bodyParser.json());

app.use('/signup', signupRoutes);
app.use('/verify', verifyRoutes);

app.get('/', (req, res) => {
  res.send("🚀 Signup MS is running");
});

module.exports = app;
