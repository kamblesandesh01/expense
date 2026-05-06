import mongoose, { Model, Schema } from "mongoose";
import { UserRole } from "@shared/api";

export interface UserDocument {
  fullName: string;
  email: string;
  password: string;
  role: UserRole;
}

const userSchema = new Schema<UserDocument>(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
  },
  { timestamps: true },
);

const existingUserModel = mongoose.models.User as Model<UserDocument> | undefined;
export const UserModel =
  existingUserModel ?? mongoose.model<UserDocument>("User", userSchema);
