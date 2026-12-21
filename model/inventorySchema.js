const { Schema, model } = require("mongoose");

const inventorySchema = new Schema(
  {
    product_id: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    warehouse_id: {
      type: Schema.Types.ObjectId,
      ref: "Warehouse",
      required: true,
    },
    quantity: { type: Number, min: 0, required: true },
  },
  { timestamps: { createdAt: false, updatedAt: "updated_at" } },
);

inventorySchema.index({ product_id: 1, warehouse_id: 1 }, { unique: true });
const Inventory = model("Inventory", inventorySchema, "inventory");
module.exports = { Inventory };
