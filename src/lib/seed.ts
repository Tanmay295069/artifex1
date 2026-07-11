import bcrypt from "bcryptjs";
import dbConnect from "@/lib/mongodb";
import { defaultCourses, defaultFaculty } from "@/lib/default-data";
import Course from "@/models/Course";
import Faculty from "@/models/Faculty";
import User from "@/models/User";

export async function ensureSeedData() {
  await dbConnect();

  const [courseCount, facultyCount] = await Promise.all([Course.countDocuments(), Faculty.countDocuments()]);

  if (courseCount === 0) {
    await Course.insertMany(defaultCourses);
  }

  if (facultyCount === 0) {
    await Faculty.insertMany(defaultFaculty);
  }
}

export async function ensureAdminUser() {
  await dbConnect();

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    return;
  }

  const existing = await User.findOne({ email: adminEmail.toLowerCase() });
  if (existing) return;

  const hash = await bcrypt.hash(adminPassword, 10);
  await User.create({
    name: "Artifex Admin",
    email: adminEmail.toLowerCase(),
    passwordHash: hash,
    role: "admin",
  });
}
