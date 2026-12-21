const Joi = require("joi");

const orderItemValidationSchema = Joi.object({
  order_id: Joi.string().hex().length(24).required(),
  product_id: Joi.string().hex().length(24).required(),
  quantity: Joi.number().integer().min(1).required(),
  unit_price: Joi.number().precision(2).min(0).required(),
}).required();

const updateOrderItemValidationSchema = Joi.object({
  order_id: Joi.string().hex().length(24).optional(),
  product_id: Joi.string().hex().length(24).optional(),
  quantity: Joi.number().integer().min(1).optional(),
  unit_price: Joi.number().precision(2).min(0).optional(),
}).min(1).required();

module.exports = { orderItemValidationSchema, updateOrderItemValidationSchema };
