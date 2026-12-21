const { Schema, model } = require("mongoose");

const brandSchema = new Schema(
  {
    name: { type: String, maxlength: 80, trim: true, unique: true, required: true },
    country: { type: String, maxlength: 60, trim: true },
    website: { type: String, maxlength: 120, trim: true },
  }
);

const Brand = model("Brand", brandSchema, "brands");
module.exports = { Brand };
