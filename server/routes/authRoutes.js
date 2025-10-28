<<<<<<< HEAD
const express = require("express");
const { verifyOtp } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");
const {
  registerUser,
  loginUser,
  getUserInfo,
} = require("../controllers/authController");
const upload = require("../middleware/uploadMiddleware");
const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/verify-otp", verifyOtp);
router.get("/getUser", protect, getUserInfo);

router.post("/upload-image", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  // Use BACKEND_URL from env, fallback to request protocol+host (for localhost testing)
  const serverUrl = process.env.BACKEND_URL || `${req.protocol}://${req.get("host")}`;
  const imageUrl = `${serverUrl}/uploads/${req.file.filename}`;

  console.log("Uploaded image URL: ",imageUrl);
  res.status(200).json({ imageUrl });
});
=======
const express = require('express');
const router = express.Router();
const { 
  register, 
  verifyOTP, 
  login, 
  getMe, 
  resendOTP 
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// Public routes
router.post('/register', register);
router.post('/verify-otp', verifyOTP);
router.post('/login', login);
router.post('/resend-otp', resendOTP);

// Protected routes
router.get('/me', protect, getMe);
>>>>>>> 9bf6e17 (Initial commit - Expense Tracker)

module.exports = router;