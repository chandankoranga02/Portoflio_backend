import bcrypt from "bcrypt";
import User from "../../../models/user.js";
import signJwt from "../../../utils/jwt.sign.js";

const ALLOWED_ROLES = ["cms", "console"];

const LoginService = async (email, password, role) => {
  const normalizedEmail = email?.trim().toLowerCase();
  const normalizedRole = role?.trim().toLowerCase();

  if (!normalizedEmail || !password || !normalizedRole) {
    throw new Error("Email, password, and role are required");
  }

  if (!ALLOWED_ROLES.includes(normalizedRole)) {
    throw new Error("Invalid role. Must be 'cms' or 'console'");
  }

  // Must match BOTH email and role; any other combination fails authentication
  const user = await User.findOne({
    email: normalizedEmail,
    role: normalizedRole,
  }).select("+hashedPassword");

  if (!user) {
    throw new Error("Invalid email, password, or role");
  }

  const passwordValid = await bcrypt.compare(password, user.hashedPassword);

  if (!passwordValid) {
    throw new Error("Invalid email, password, or role");
  }

  const token = signJwt({
    userId: user._id.toString(),
    email: user.email,
    role: user.role,
  });

  return {
    user: {
      id: user._id,
      email: user.email,
      role: user.role,
    },
    token,
  };
};

export default LoginService;
