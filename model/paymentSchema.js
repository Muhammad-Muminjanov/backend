const { Schema, model } = require("mongoose");

const paymentSchema = new Schema(
  {
    order_id: { type: Schema.Types.ObjectId, ref: "Order", required: true },
    amount: { type: Number, min: 0, required: true },
    method: { type: String, maxlength: 20, trim: true, required: true },
    status: { type: String, maxlength: 20, trim: true, required: true },
    transaction_code: { type: String, maxlength: 64, trim: true },
    paid_at: { type: Date },
  }
);

const Payment = model("Payment", paymentSchema, "payments");
module.exports = { Payment };
