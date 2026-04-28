import mongoose from "mongoose";
import Admin from "../models/Admin.js";
import { connectDB } from "../config/db.js";
import { env } from "../config/env.js";

const run = async () => {
  try {
    await connectDB();

    const adminEmail = env.adminEmail.toLowerCase();
    let admin = await Admin.findOne({ email: adminEmail }).select("+password");

    if (!admin) {
      admin = new Admin({
        email: adminEmail,
        password: env.adminPassword,
        role: env.adminRole,
      });
    } else {
      admin.password = env.adminPassword;
      admin.role = env.adminRole;
    }

    await admin.save();

    console.log(`Admin password reset successfully for ${admin.email}`);
  } catch (error) {
    console.error("Failed to reset admin password", error);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

run();
