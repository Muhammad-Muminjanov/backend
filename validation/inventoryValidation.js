const Joi = require("joi");

const inventoryValidationSchema = Joi.object({
  product_id: Joi.string().hex().length(24).required(),
  warehouse_id: Joi.string().hex().length(24).required(),
  quantity: Joi.number().integer().min(0).required(),
}).required();

const updateInventoryValidationSchema = Joi.object({
  product_id: Joi.string().hex().length(24).optional(),
  warehouse_id: Joi.string().hex().length(24).optional(),
  quantity: Joi.number().integer().min(0).optional(),
}).min(1).required();

module.exports = { inventoryValidationSchema, updateInventoryValidationSchema };
