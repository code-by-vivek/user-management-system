import mongoose from "mongoose";
import { ROLE_LIST, USER_ROLES } from "../constants/role.constants.js";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      minlength: 3,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim:true,
    },
    phone: {
      type: String,
      required: true,
      minlength: 10,
      maxlength: 10,
      trim: true,
    },
    role: {
      type: String,
      required: true,
      enum: ROLE_LIST,
      default: USER_ROLES.USER,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { 
    timestamps: true 
  }
);

export const User = mongoose.model("User", userSchema);
