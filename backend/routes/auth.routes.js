const express = require('express');
const router = express.Router();
const { register, login, getReceivers } = require('../controllers/auth.controller');

router.post('/register', register);
router.post('/login', login);
router.get('/receivers', getReceivers);

module.exports = router;
