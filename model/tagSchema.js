const { Schema, model } = require("mongoose");

const tagSchema = new Schema(
  {
    name: { type: String, maxlength: 50, trim: true, unique: true, required: true },
  }
);

const Tag = model("Tag", tagSchema, "tags");
module.exports = { Tag };
