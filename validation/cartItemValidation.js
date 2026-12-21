const Joi = require("joi");

const cartItemValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).required(),
  product_id: Joi.string().hex().length(24).required(),
  quantity: Joi.number().integer().min(1).required(),
}).required();

const updateCartItemValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).optional(),
  product_id: Joi.string().hex().length(24).optional(),
  quantity: Joi.number().integer().min(1).optional(),
}).min(1).required();

module.exports = { cartItemValidationSchema, updateCartItemValidationSchema };
