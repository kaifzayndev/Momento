const bcrypt = require("bcryptjs");
const Photo = require("../models/Photo");
const User = require("../models/User");
const seedPhotos = require("../data/seedPhotos");

/**
 * Seeds initial curated photos and default demo accounts if collections are empty.
 */
async function seedDatabase() {
  const photoCount = await Photo.countDocuments();
  if (photoCount === 0) {
    await Photo.insertMany(seedPhotos);
    console.log(`[Seed] Inserted ${seedPhotos.length} initial gallery photos.`);
  }

  const adminEmail = "admin@bwu.edu";
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash("admin123", 10);
    await User.create({
      email: adminEmail,
      passwordHash,
      role: "admin",
      favorites: [],
      likedPhotos: [],
    });
    console.log(`[Seed] Created default admin account (${adminEmail}).`);
  }
}

module.exports = seedDatabase;
