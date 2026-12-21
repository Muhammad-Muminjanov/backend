const { Schema, model } = require("mongoose");

const orderSchema = new Schema(
  {
    user_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
    address_id: { type: Schema.Types.ObjectId, ref: "Address", required: true },
    coupon_id: { type: Schema.Types.ObjectId, ref: "Coupon" },
    status: { type: String, maxlength: 20, trim: true, required: true },
    total_amount: { type: Number, min: 0, required: true },
    delivered_at: { type: Date },
  },
  { timestamps: { createdAt: "ordered_at", updatedAt: false } }
);

const Order = model("Order", orderSchema, "orders");
module.exports = { Order };
