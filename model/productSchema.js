const { Schema, model } = require("mongoose");

const productSchema = new Schema(
  {
    category_id: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    brand_id: { type: Schema.Types.ObjectId, ref: "Brand" },
    name: { type: String, maxlength: 150, trim: true, required: true },
    description: { type: String, trim: true },
    price: { type: Number, min: 0, required: true },
    discount_percent: { type: Number, min: 0, max: 100, default: 0 },
    is_active: { type: Boolean, default: true },
  },
  { timestamps: { createdAt: "created_at", updatedAt: false } }
);

const Product = model("Product", productSchema, "products");
module.exports = { Product };
