const mongoose = require("mongoose");

/**
 * Connect to MongoDB Atlas using MONGO_URI from environment variables.
 * If MONGO_URI is not set, logs a warning and returns false so the server
 * can still start in health-check mode until configured.
 */
async function connectDB() {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.warn(
      "[DB] MONGO_URI is not set in server/.env. Add your MongoDB Atlas connection string to enable database persistence."
    );
    return false;
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`[DB] Connected to MongoDB Atlas: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error(`[DB] MongoDB connection error: ${error.message}`);
    throw error;
  }
}

module.exports = connectDB;
