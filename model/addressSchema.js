const { Schema, model } = require("mongoose");

const addressSchema = new Schema(
  {
    user_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
    city: { type: String, maxlength: 60, trim: true, required: true },
    // district: { type: String, maxlength: 60, trim: true },
    street: { type: String, maxlength: 120, trim: true, required: true },
    house_number: { type: String, maxlength: 10, trim: true },
    // postal_code: { type: String, maxlength: 10, trim: true },
    // is_default: { type: Boolean, default: false },
  }
);

const Address = model("Address", addressSchema, "addresses");
module.exports = { Address };
