const { Schema, model } = require("mongoose");

const cartItemSchema = new Schema(
  {
    user_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
    product_id: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    quantity: { type: Number, min: 1, required: true },
  },
  { timestamps: { createdAt: "added_at", updatedAt: false } }
);

cartItemSchema.index({ user_id: 1, product_id: 1 }, { unique: true });
const CartItem = model("CartItem", cartItemSchema, "cart_items");
module.exports = { CartItem };
