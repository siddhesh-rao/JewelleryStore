import Admin from "../models/Admin.js";
import { env } from "../config/env.js";

export const ensureDefaultAdmin = async () => {
  const existingAdmin = await Admin.findOne({ email: env.adminEmail.toLowerCase() });

  if (existingAdmin) {
    return existingAdmin;
  }

  const admin = await Admin.create({
    email: env.adminEmail.toLowerCase(),
    password: env.adminPassword,
    role: env.adminRole,
  });

  console.log(`Default admin created for ${admin.email}`);
  return admin;
};

