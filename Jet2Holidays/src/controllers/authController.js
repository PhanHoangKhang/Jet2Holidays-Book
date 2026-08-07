import bcrypt from 'bcrypt'
import crypto from "crypto";
import User from '../models/userModel.js'
import { sendMail } from "../utils/mailer.js";
import { v2 as cloudinary } from "cloudinary";

const renderResetPassword = (res, { step = "email", error = null, message = null, email = "" }) => {
  res.render("auth/forgetPassword", {
    step,
    error,
    message,
    email
  });
};

const isStrongPassword = (password) => {
  return (
    password.length >= 8 &&
    /[0-9]/.test(password) &&
    /[a-z]/.test(password) &&
    /[A-Z]/.test(password)
  );
};

const signUp = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.render("auth/signUp", { error: "All fields are required" });
    }

    if (username.length < 3) {
      return res.render("auth/signUp", {
        error: "Username must be at least 3 characters",
      });
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!validEmail) {
      return res.render("auth/signUp", { error: "Email is not valid" });
    }

    const strongPassword =
      password.length >= 8 &&
      /[0-9]/.test(password) &&
      /[a-z]/.test(password) &&
      /[A-Z]/.test(password);

    if (!strongPassword) {
      return res.render("auth/signUp", {
        error:
          "Password must be at least 8 characters and include uppercase, lowercase and a number",
      });
    }

    const existing = await User.findOne({ email });

    if (existing) {
      return res.render("auth/signUp", {
        error: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      username,
      email,
      password: hashedPassword,
      role: "user",
      isActive: true,
    });

    req.session.user = {
      _id: newUser._id,
      username: newUser.username,
      email: newUser.email,
      role: newUser.role,
      avatar: newUser.avatar,
      description: newUser.description,
    };

    res.redirect("/");
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).render("auth/signUp", {
      error: "Something went wrong. Please try again.",
    });
  }
};


const signIn = async(req, res) => {
    const { email, password }  = req.body

    if (!email && !password) {
        return res.render("auth/signIn", { error: "Please enter your email and password." });
    }

    const user = await User.findOne({email})

    if (!user) {
       return res.render("auth/signIn", { error: "User not found!" });
    }

    // Check if user account is active (not banned)
    if (user.isActive === false) {
       return res.render("auth/signIn", { error: "Your account has been deactivated. Please contact support." });
    }

    if(user.password === null) {
      return res.render("auth/signIn", { error: "Your account is logged in with Google, please login in with Google or click Forget Password to reset the new password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
       return res.render("auth/signIn", { error: "Wrong password!" });
    }

    req.session.user = {
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        description: user.description,
    }

    // Get the returnTo URL from session, or determine redirect based on role
    const returnTo = req.session.returnTo;
    delete req.session.returnTo; // Clear returnTo after use

    // Determine where to redirect
    let redirectUrl;
    if (returnTo) {
        redirectUrl = returnTo;
    } else if (req.session.user.role === 'admin') {
        redirectUrl = '/admin';
    } else {
        redirectUrl = '/';
    }

    res.redirect(redirectUrl)
}

const logOut = (req, res) => {
    req.session.destroy(() => {
        res.clearCookie("connect.sid");
        res.redirect("/");
    })
}

const updateAccount = async (req, res) => {
    const userId = req.session.user._id
    const {username, description} = req.body

    const userUpdated = await User.findByIdAndUpdate(
        userId, 
        {
            username,
            description
        },
        {
            new: true,
            runValidators: true
        }
    )

    if (!userUpdated) return res.redirect('/auth/login')

    req.session.user.username = userUpdated.username;
    req.session.user.description = userUpdated.description;

    res.redirect('/auth/account')
}

const uploadAvatar = async (req, res) => {
  try {
    if (!req.session?.user) {
      return res.redirect("/auth/login");
    }

    if (!req.file) {
      return res.redirect("/auth/account?error=NoFile");
    }

    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        {
          folder: "avatars",
          public_id: req.session.user._id,
          overwrite: true,
          resource_type: "image"
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      ).end(req.file.buffer);
    });

    await User.findByIdAndUpdate(req.session.user._id, {
      avatar: result.secure_url
    });

    req.session.user.avatar = result.secure_url;

    if (req.session.user.role === "admin") {
      res.redirect("/admin/account");
    } else {
      res.redirect("/auth/account");
    }

  } catch (error) {
    console.error(error);
    res.redirect("/account?error=UploadFailed");
  }
};

const showResetPassword = (req, res) => {
  const step = req.query.step || "email";
  const email = req.session.resetEmail || "";
  renderResetPassword(res, { step, email });
};

const forgotPassword = async (req, res) => {
  try {
    const email = (req.body.email || "").trim().toLowerCase();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return renderResetPassword(res, {
        step: "email",
        error: "Please enter a valid email address.",
        email
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return renderResetPassword(res, {
        step: "email",
        error: "No account found for that email address.",
        email
      });
    }

    const code = crypto.randomInt(100000, 1000000).toString();
    const codeHash = crypto.createHash("sha256").update(code).digest("hex");

    user.resetCodeHash = codeHash;
    user.resetCodeExpires = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    const subject = "Your Jet2Holidays password reset code";
    const text = `Your password reset code is: ${code}\n\nThis code expires in 10 minutes.`;
    const html = `<p>Your password reset code is: <strong>${code}</strong></p><p>This code expires in 10 minutes.</p>`;

    await sendMail({
      to: user.email,
      subject,
      text,
      html
    });

    req.session.resetEmail = user.email;
    req.session.resetVerified = false;

    return renderResetPassword(res, {
      step: "verify",
      message: "We sent a verification code to your email.",
      email: user.email
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    return renderResetPassword(res, {
      step: "email",
      error: "Unable to send reset email. Please try again later."
    });
  }
};

const verifyResetCode = async (req, res) => {
  try {
    const email = (req.body.email || req.session.resetEmail || "").trim().toLowerCase();
    const code = (req.body.code || "").trim();

    if (!email || !code) {
      return renderResetPassword(res, {
        step: "verify",
        error: "Please enter the code we sent to your email.",
        email
      });
    }

    const user = await User.findOne({ email });

    if (!user || !user.resetCodeHash || !user.resetCodeExpires) {
      return renderResetPassword(res, {
        step: "verify",
        error: "Reset code not found. Please request a new one.",
        email
      });
    }

    if (user.resetCodeExpires < new Date()) {
      return renderResetPassword(res, {
        step: "verify",
        error: "Reset code has expired. Please request a new one.",
        email
      });
    }

    const codeHash = crypto.createHash("sha256").update(code).digest("hex");

    if (codeHash !== user.resetCodeHash) {
      return renderResetPassword(res, {
        step: "verify",
        error: "Invalid verification code. Please try again.",
        email
      });
    }

    req.session.resetEmail = email;
    req.session.resetVerified = true;

    return renderResetPassword(res, {
      step: "new",
      email
    });
  } catch (error) {
    console.error("Verify reset code error:", error);
    return renderResetPassword(res, {
      step: "verify",
      error: "Unable to verify code. Please try again.",
      email: req.body.email || ""
    });
  }
};

const resendResetCode = async (req, res) => {
  try {
    const email = (req.session.resetEmail || "").trim().toLowerCase();

    if (!email) {
      return renderResetPassword(res, {
        step: "email",
        error: "Enter your email to resend the code."
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return renderResetPassword(res, {
        step: "email",
        error: "No account found for that email address."
      });
    }

    const code = crypto.randomInt(100000, 1000000).toString();
    const codeHash = crypto.createHash("sha256").update(code).digest("hex");

    user.resetCodeHash = codeHash;
    user.resetCodeExpires = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    const subject = "Your Jet2Holidays password reset code";
    const text = `Your new password reset code is: ${code}\n\nThis code expires in 10 minutes.`;
    const html = `<p>Your new password reset code is: <strong>${code}</strong></p><p>This code expires in 10 minutes.</p>`;

    await sendMail({
      to: user.email,
      subject,
      text,
      html
    });

    req.session.resetVerified = false;

    return renderResetPassword(res, {
      step: "verify",
      message: "A new verification code has been sent.",
      email
    });
  } catch (error) {
    console.error("Resend reset code error:", error);
    return renderResetPassword(res, {
      step: "verify",
      error: "Unable to resend code. Please try again later.",
      email: req.session.resetEmail || ""
    });
  }
};

const resetPassword = async (req, res) => {
  try {
    const email = (req.body.email || req.session.resetEmail || "").trim().toLowerCase();
    const { password, confirmPassword } = req.body;

    if (!req.session.resetVerified) {
      return renderResetPassword(res, {
        step: "verify",
        error: "Please verify your code before resetting your password.",
        email
      });
    }

    if (!email) {
      return renderResetPassword(res, {
        step: "email",
        error: "Please enter your email to reset your password."
      });
    }

    if (!password || !confirmPassword) {
      return renderResetPassword(res, {
        step: "new",
        error: "Please enter and confirm your new password.",
        email
      });
    }

    if (!isStrongPassword(password)) {
      return renderResetPassword(res, {
        step: "new",
        error:
          "Password must be at least 8 characters and include uppercase, lowercase and a number.",
        email
      });
    }

    if (password !== confirmPassword) {
      return renderResetPassword(res, {
        step: "new",
        error: "Passwords do not match. Please try again.",
        email
      });
    }

    const user = await User.findOne({ email });

    if (!user || !user.resetCodeExpires || user.resetCodeExpires < new Date()) {
      return renderResetPassword(res, {
        step: "verify",
        error: "Reset code has expired. Please request a new one.",
        email
      });
    }

    user.password = await bcrypt.hash(password, 10);
    user.resetCodeHash = null;
    user.resetCodeExpires = null;
    await user.save();

    req.session.resetEmail = null;
    req.session.resetVerified = false;

    return renderResetPassword(res, {
      step: "success"
    });
  } catch (error) {
    console.error("Reset password error:", error);
    return renderResetPassword(res, {
      step: "new",
      error: "Unable to reset password. Please try again.",
      email: req.body.email || ""
    });
  }
};

/**
 * Delete user account with password confirmation
 */
const deleteAccount = async (req, res) => {
  try {
    if (!req.session.user) {
      return res.status(401).json({ message: 'Please log in to delete your account' });
    }

    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ message: 'Password is required' });
    }

    const userId = req.session.user._id;

    // Find the user
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Incorrect password' });
    }

    // Delete user's avatar from Cloudinary if exists
    if (user.avatar && user.avatar.includes('cloudinary')) {
      try {
        const publicId = user.avatar.split('/').pop().split('.')[0];
        await cloudinary.uploader.destroy(`avatars/${publicId}`);
      } catch (error) {
        console.error('Error deleting avatar from Cloudinary:', error);
      }
    }

    // Delete the user
    await User.findByIdAndDelete(userId);

    // Destroy the session
    req.session.destroy((err) => {
      if (err) {
        console.error('Error destroying session:', err);
      }
    });

    res.status(200).json({ message: 'Account deleted successfully' });
  } catch (error) {
    console.error('Error deleting account:', error);
    res.status(500).json({ message: 'Failed to delete account. Please try again.' });
  }
};

export {
  signUp,
  signIn,
  logOut,
  updateAccount,
  uploadAvatar,
  showResetPassword,
  forgotPassword,
  verifyResetCode,
  resendResetCode,
  resetPassword,
  deleteAccount
}
