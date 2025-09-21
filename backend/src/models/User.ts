import mongoose, { Document, Schema } from "mongoose";
import { IUser } from "../interfaces/IUser";

const userSchema = new Schema<IUser>(
  {
    fullName: {
      type: String,
      required: [true, "Name is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
    },
    role: {
      type: String,
      enum: ["employee", "manager", "hr"],
      default: "employee",
    },
  },
  { timestamps: true }
);

export default mongoose.model<IUser>("User", userSchema);
