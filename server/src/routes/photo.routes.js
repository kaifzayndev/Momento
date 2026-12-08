const express = require("express");
const {
  getPhotos,
  getPhotoById,
  createPhoto,
  updatePhoto,
  deletePhoto,
  toggleLikePhoto,
} = require("../controllers/photoController");
const { protect, requireAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getPhotos);
router.get("/:id", getPhotoById);
router.post("/", protect, requireAdmin, createPhoto);
router.put("/:id", protect, requireAdmin, updatePhoto);
router.delete("/:id", protect, requireAdmin, deletePhoto);
router.patch("/:id/like", toggleLikePhoto);

module.exports = router;
