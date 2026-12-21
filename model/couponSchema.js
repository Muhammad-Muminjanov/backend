const { Schema, model } = require("mongoose");

const couponSchema = new Schema(
  {
    code: { type: String, maxlength: 30, trim: true, unique: true, required: true },
    discount_percent: { type: Number, min: 0, max: 100, required: true },
    valid_from: { type: Date, required: true },
    valid_to: { type: Date, required: true },
    usage_limit: { type: Number, min: 1 },
    is_active: { type: Boolean, default: true },
  }
);

const Coupon = model("Coupon", couponSchema, "coupons");
module.exports = { Coupon };
