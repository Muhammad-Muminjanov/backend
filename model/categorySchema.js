const { Schema, model } = require("mongoose");

const categorySchema = new Schema(
  {
    parent_id: { type: Schema.Types.ObjectId, ref: "Category" },
    name: { type: String, maxlength: 80, trim: true, required: true },
    slug: { type: String, maxlength: 80, trim: true, unique: true, required: true },
  }
);

const Category = model("Category", categorySchema, "categories");
module.exports = { Category };
