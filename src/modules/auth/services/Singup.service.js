import bcrypt from "bcrypt";
import User from "../../../models/user.js";

const ALLOWED_ROLES = ["cms", "console"];

const SignupService = async (email, password, role) => {
  const normalizedEmail = email?.trim().toLowerCase();
  const normalizedRole = role?.trim().toLowerCase();

  if (!normalizedEmail || !password || !normalizedRole) {
    throw new Error("Email, password, and role are required");
  }

  if (!ALLOWED_ROLES.includes(normalizedRole)) {
    throw new Error("Invalid role");
  }

  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters long");
  }

  // Check if user already exists
  const existingUser = await User.findOne({ email: normalizedEmail });

  if (existingUser) {
    throw new Error("User already exists");
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create user with role
  const user = await User.create({
    email: normalizedEmail,
    role: normalizedRole,
    hashedPassword,
  });

  return {
    user: {
      id: user._id,
      email: user.email,
      role: user.role,
    },
  };
};

export default SignupService;