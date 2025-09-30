// verifyRoutes.js
const express = require('express');
const { verify } = require('../controllers/verifyController');
const router = express.Router();

router.post('/', verify);

module.exports = router;
