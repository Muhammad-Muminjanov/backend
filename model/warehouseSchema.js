const { Schema, model } = require("mongoose");

const warehouseSchema = new Schema(
  {
    name: { type: String, maxlength: 80, trim: true, required: true },
    city: { type: String, maxlength: 60, trim: true, required: true },
    address: { type: String, maxlength: 150, trim: true },
    phone_number: { type: String, maxlength: 20, trim: true },
  }
);

const Warehouse = model("Warehouse", warehouseSchema, "warehouses");
module.exports = { Warehouse };
