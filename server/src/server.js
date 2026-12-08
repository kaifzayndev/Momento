require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");
const seedDatabase = require("./config/seed");

const port = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    const connected = await connectDB();
    if (connected) {
      await seedDatabase();
    }

    app.listen(port, () => {
      console.log(`Momento API listening on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to start Momento API:", error.message);
    process.exit(1);
  }
}

startServer();
