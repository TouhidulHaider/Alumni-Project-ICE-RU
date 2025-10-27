import bcrypt from "bcryptjs";
import crypto from "crypto";
import jwt, { Secret, SignOptions } from "jsonwebtoken";
import mongoose, { Document, Schema } from "mongoose";

import { ENV } from "../config/env.js";
import { IUser, IUserMethods, UserRoleEnum } from "../types/user.types.js";
import { generateOTP } from "../utils/otp.js";

export type IUserDocument = IUser & IUserMethods & Document;

const experienceSchema = new Schema(
  {
    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
    },
    designation: {
      type: String,
      required: [true, "Designation is required"],
      trim: true,
    },
    startDate: {
      type: Date,
      required: [true, "Start date is required"],
    },
    endDate: {
      type: Date,
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description must be at most 500 characters"],
    },
    isCurrent: {
      type: Boolean,
      default: false,
    },
  },
  { _id: false }
);

const socialLinksSchema = new Schema(
  {
    linkedin: {
      type: String,
      trim: true,
      match: [/^https?:\/\/(www\.)?linkedin\.com\/in\/[a-zA-Z0-9_-]+\/?$/, "Invalid LinkedIn URL"],
    },
    github: {
      type: String,
      trim: true,
      match: [/^https?:\/\/(www\.)?github\.com\/[a-zA-Z0-9_-]+\/?$/, "Invalid GitHub URL"],
    },
    twitter: {
      type: String,
      trim: true,
      match: [/^https?:\/\/(www\.)?twitter\.com\/[a-zA-Z0-9_-]+\/?$/, "Invalid Twitter URL"],
    },
    facebook: {
      type: String,
      trim: true,
      match: [/^https?:\/\/(www\.)?facebook\.com\/[a-zA-Z0-9._-]+\/?$/, "Invalid Facebook URL"],
    },
    whatsapp: {
      type: String,
      trim: true,
      match: [/^\+?[1-9]\d{1,14}\/?$/, "Invalid WhatsApp number"],
    },
    portfolio: {
      type: String,
      trim: true,
      match: [/^https?:\/\/[\w\-]+(\.[\w\-]+)+[/#?]?.*$/, "Invalid portfolio URL"],
    },
  },
  { _id: false }
);

const userSchema = new Schema<IUserDocument>(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: [3, "Full name must be at least 3 characters"],
      maxlength: [100, "Full name must be at most 100 characters"],
    },
    uniId: {
      type: String,
      required: [true, "Student ID is required"],
      trim: true,
      unique: true,
      sparse: true, // Allows for unique constraint on null values
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, "Invalid email address"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      select: false, // Exclude password from queries by default
    },
    role: {
      type: String,
      enum: Object.values(UserRoleEnum),
      default: UserRoleEnum.User,
    },
    isApproved: {
      type: Boolean,
      default: false,
    },
    isApprovalNeeded: {
      type: Boolean,
      default: true,
    },
    avatar: {
      public_id: {
        type: String,
        default: "default_profile",
      },
      url: {
        type: String,
        default: "/profile.png",
      },
    },
    bio: {
      type: String,
      trim: true,
      maxlength: [500, "Bio must be at most 500 characters"],
    },
    graduationYear: {
      type: Number,
      min: [2000, "Graduation year must be a valid year"],
      max: new Date().getFullYear() + 10,
    },
    batchNo: {
      type: Number,
      min: [1, "Batch number must be at least 1"],
      max: [999, "Batch number must be at most 999"],
    },
    session: {
      type: String,
      trim: true,
    },
    phoneNo: {
      type: String,
      trim: true,
      match: [/^\+?[1-9]\d{1,14}$/, "Invalid phone number format"],
    },
    experiences: [experienceSchema],
    socialLinks: socialLinksSchema,
    resetPasswordToken: {
      type: String,
    },
    resetPasswordTokenExpires: {
      type: Date,
    },
    otp: {
      type: String,
      select: false, // Exclude OTP from queries by default
    },
    otpExpires: {
      type: Date,
      select: false,
    },
    lastLogin: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (_doc, ret) => {
        // Remove the password and reset token from the output
        delete ret.password;
        delete ret.resetPasswordToken;
        delete ret.otp;
        return ret;
      },
    },
    toObject: {
      virtuals: true,
      transform: (_doc, ret) => {
        // Remove the password and reset token from the output
        delete ret.password;
        delete ret.resetPasswordToken;
        delete ret.otp;
        return ret;
      },
    },
  }
);

// Hash the password before saving
userSchema.pre<IUserDocument>("save", async function (next) {
  // Only hash the password if it has been modified or is new
  if (!this.isModified("password")) return next();

  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  return next();
});

// Verify password method
userSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Generate JWT token method
userSchema.methods.getAuthToken = function (): string {
  const token = jwt.sign(
    {
      id: this._id,
      email: this.email,
      role: this.role,
    },
    ENV.JWT_SECRET as Secret,
    {
      expiresIn: "2d",
      algorithm: "HS256",
    } as SignOptions
  );
  return token;
};

// Generate Reset Password Token
userSchema.methods.getResetPasswordToken = function (): string {
  const resetToken = crypto.randomBytes(20).toString("hex");
  this.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex");
  this.resetPasswordTokenExpires = new Date(Date.now() + 10 * 60 * 1000);
  return resetToken;
};

// Generate OTP
userSchema.methods.getOTP = function (): string {
  const otp = generateOTP();
  this.otp = otp;
  this.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
  return otp;
};

userSchema.index({ resetPasswordToken: 1 });
userSchema.index({ otp: 1 });

const User = mongoose.model("User", userSchema);
export default User;
