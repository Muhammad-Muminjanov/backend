const Joi = require("joi");

const orderValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).required(),
  address_id: Joi.string().hex().length(24).required(),
  coupon_id: Joi.string().hex().length(24).allow(null).optional(),
  status: Joi.string().trim().max(20).required(),
  total_amount: Joi.number().precision(2).min(0).required(),
  delivered_at: Joi.date().iso().optional(),
}).required();

const updateOrderValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).optional(),
  address_id: Joi.string().hex().length(24).optional(),
  coupon_id: Joi.string().hex().length(24).allow(null).optional(),
  status: Joi.string().trim().max(20).optional(),
  total_amount: Joi.number().precision(2).min(0).optional(),
  delivered_at: Joi.date().iso().optional(),
}).min(1).required();

module.exports = { orderValidationSchema, updateOrderValidationSchema };
