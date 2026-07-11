import mongoose, { Model, Schema, Types } from "mongoose";

export type UserRole = "student" | "admin";

export interface IUser {
  _id: Types.ObjectId;
  name: string;
  phone?: string;
  email?: string;
  passwordHash?: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, unique: true, sparse: true, trim: true },
    email: { type: String, unique: true, sparse: true, trim: true, lowercase: true },
    passwordHash: { type: String },
    role: { type: String, enum: ["student", "admin"], required: true },
  },
  { timestamps: true },
);

const User = (mongoose.models.User as Model<IUser>) || mongoose.model<IUser>("User", UserSchema);

export default User;
