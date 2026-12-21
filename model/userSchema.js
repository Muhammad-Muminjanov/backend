const { Schema, model } = require("mongoose");

const userSchema = new Schema(
  {
    first_name: { type: String, maxlength: 50, trim: true, required: true },
    last_name: { type: String, maxlength: 50, trim: true, required: true },
    email: { type: String, maxlength: 120, lowercase: true, trim: true, unique: true, required: true },
    phone_number: { type: String, maxlength: 20, trim: true, required: true },
    password_hash: { type: String, maxlength: 255, select: false, required: true },
    birth_date: { type: Date },
    is_active: { type: Boolean, default: true },
  },
  { timestamps: { createdAt: "created_at", updatedAt: false } }
);

const User = model("User", userSchema, "users");
module.exports = { User };
