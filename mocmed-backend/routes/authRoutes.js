const express = require("express");
const router = express.Router();
const { registerUser, loginUser } = require("../controllers/authController");
const { getPatients } = require("../controllers/authController");
const { protect, authorize } = require("../middleware/authMiddleWare");
const { verifyOtp } = require("../controllers/authController");

router.post("/verify-otp", verifyOtp);

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/patients", protect, authorize("SUPERADMIN"), getPatients);

module.exports = router;
