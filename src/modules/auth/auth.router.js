import express from "express";
import { Login , Logout } from "./auth.controller.js";
// Disabled signup temporarily — only login & logout are active
// import { signup } from "./auth.controller.js";
// Disabled until OTP model/template/util dependencies are restored
// import { GenerateResetOtp , VerifyResetOtp , ResetPassword} from "./otp.controller.js"
import { loginLimiter } from "../../middleware/ratelimiter.js"

const router = express.Router();

// Active auth routes
router.post("/login", loginLimiter , Login);
router.post("/logout", Logout);

// Signup routes temporarily disabled
// router.post("/signup", signup);
// router.post("/singup", signup); // backward-compatible alias

// OTP Apis (disabled until passwordReset model, OtpGenerator, and email template are restored)
// router.post("/resetPassword/otp/verifyOtp" , VerifyResetOtp);
// router.patch("/resetPassword", ResetPassword)
// router.post("/resetPassword/otp/generateOTP", GenerateResetOtp);

export default router;
