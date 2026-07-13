const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
} = require("../controllers/authcontrollers");

const authMiddleware = require("../middleware/authMiddleware");
const User = require("../models/user");

// ================= AUTH =================
router.post("/register", registerUser);
router.post("/login", loginUser);

// ================= PROFILE =================
router.get("/profile", authMiddleware, getProfile);
router.put("/profile", authMiddleware, updateProfile);

// ================= GET WISHLIST =================
router.get("/wishlist", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("wishlist");
    res.json(user.wishlist);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

// ================= ADD TO WISHLIST =================
router.post("/wishlist/:bookId", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user.wishlist.includes(req.params.bookId)) {
      user.wishlist.push(req.params.bookId);
      await user.save();
    }

    const updatedUser = await User.findById(req.user.id).populate("wishlist");

    res.json(updatedUser.wishlist);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

// ================= REMOVE FROM WISHLIST =================
router.delete("/wishlist/:bookId", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    user.wishlist = user.wishlist.filter(
      (id) => id.toString() !== req.params.bookId
    );

    await user.save();

    const updatedUser = await User.findById(req.user.id).populate("wishlist");

    res.json(updatedUser.wishlist);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;