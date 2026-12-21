const Joi = require("joi");

const paymentValidationSchema = Joi.object({
  order_id: Joi.string().hex().length(24).required(),
  amount: Joi.number().precision(2).min(0).required(),
  method: Joi.string().trim().max(20).required(),
  status: Joi.string().trim().max(20).required(),
  transaction_code: Joi.string().trim().max(64).optional(),
  paid_at: Joi.date().iso().optional(),
}).required();

const updatePaymentValidationSchema = Joi.object({
  order_id: Joi.string().hex().length(24).optional(),
  amount: Joi.number().precision(2).min(0).optional(),
  method: Joi.string().trim().max(20).optional(),
  status: Joi.string().trim().max(20).optional(),
  transaction_code: Joi.string().trim().max(64).optional(),
  paid_at: Joi.date().iso().optional(),
}).min(1).required();

module.exports = { paymentValidationSchema, updatePaymentValidationSchema };
