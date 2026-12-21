const { Schema, model } = require("mongoose");

const reviewSchema = new Schema(
  {
    user_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
    product_id: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: { type: String, trim: true },
  },
  { timestamps: { createdAt: "created_at", updatedAt: false } }
);

const Review = model("Review", reviewSchema, "reviews");
module.exports = { Review };
