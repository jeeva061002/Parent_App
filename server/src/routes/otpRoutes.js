const { Router } = require('express');
const otpController = require('../controllers/otpController');

const router = Router();

router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtp);

module.exports = router;
