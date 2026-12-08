const express = require("express");
const { login, listUsers, updatePreferences } = require("../controllers/authController");
const { protect, requireAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/login", login);
router.get("/users", protect, requireAdmin, listUsers);
router.patch("/preferences", protect, updatePreferences);

module.exports = router;
