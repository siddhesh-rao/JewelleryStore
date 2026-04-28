import app from "./app.js";
import { connectDB } from "./config/db.js";
import { env } from "./config/env.js";
import { ensureDefaultAdmin } from "./services/adminService.js";

const start = async () => {
  try {
    await connectDB();
    await ensureDefaultAdmin();

    app.listen(env.port, () => {
      console.log(`Server running on port ${env.port}`);
    });
  } catch (error) {
    console.error("Failed to boot server", error);
    process.exit(1);
  }
};

start();
