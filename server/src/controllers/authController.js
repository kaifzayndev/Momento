const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { JWT_SECRET } = require("../middleware/authMiddleware");

function signToken(user) {
  return jwt.sign(
    { id: user._id.toString(), email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

async function login(request, response, next) {
  try {
    const { identifier, password, role = "user" } = request.body;
    if (!identifier || !password || password.length < 4) {
      return response.status(400).json({
        success: false,
        message: "Please provide a valid identifier and password (min 4 characters).",
      });
    }

    const normalized = identifier.trim().toLowerCase();

    if (role === "admin") {
      const lookupEmail = normalized === "admin" ? "admin@bwu.edu" : normalized;
      const adminUser = await User.findOne({ email: lookupEmail, role: "admin" });
      if (!adminUser) {
        return response.status(401).json({
          success: false,
          message: "Invalid admin credentials.",
        });
      }

      const isMatch = await bcrypt.compare(password, adminUser.passwordHash);
      if (!isMatch) {
        return response.status(401).json({
          success: false,
          message: "Invalid admin credentials.",
        });
      }

      adminUser.lastLogin = new Date();
      await adminUser.save();

      return response.status(200).json({
        success: true,
        token: signToken(adminUser),
        user: {
          email: adminUser.email,
          role: adminUser.role,
        },
      });
    }

    // Standard user login (auto-provisions user in MongoDB on first sign-in)
    let user = await User.findOne({ email: normalized });
    if (!user) {
      const passwordHash = await bcrypt.hash(password, 10);
      user = await User.create({
        email: normalized,
        passwordHash,
        role: "user",
        favorites: [],
        likedPhotos: [1, 2, 4],
      });
    } else {
      user.lastLogin = new Date();
      await user.save();
    }

    return response.status(200).json({
      success: true,
      token: signToken(user),
      user: {
        email: user.email,
        role: user.role,
        favorites: user.favorites,
        likedPhotos: user.likedPhotos,
      },
    });
  } catch (error) {
    return next(error);
  }
}

async function listUsers(request, response, next) {
  try {
    const users = await User.find({ role: "user" }, "email role lastLogin status -_id")
      .sort({ lastLogin: -1 })
      .lean();

    const formatted = users.map((u) => ({
      email: u.email,
      role: "User",
      lastLogin: u.lastLogin ? new Date(u.lastLogin).toLocaleString() : "Active",
      status: u.status || "Active",
    }));

    return response.status(200).json({
      success: true,
      data: formatted,
    });
  } catch (error) {
    return next(error);
  }
}

async function updatePreferences(request, response, next) {
  try {
    const { favorites, likedPhotos } = request.body;
    const updates = {};
    if (Array.isArray(favorites)) updates.favorites = favorites.map(Number);
    if (Array.isArray(likedPhotos)) updates.likedPhotos = likedPhotos.map(Number);

    const user = await User.findOneAndUpdate(
      { email: request.user.email },
      { $set: updates },
      { new: true }
    ).lean();

    if (!user) {
      return response.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return response.status(200).json({
      success: true,
      data: {
        favorites: user.favorites,
        likedPhotos: user.likedPhotos,
      },
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  login,
  listUsers,
  updatePreferences,
};
