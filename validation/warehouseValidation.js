const Joi = require("joi");

const warehouseValidationSchema = Joi.object({
  name: Joi.string().trim().max(80).required(),
  city: Joi.string().trim().max(60).required(),
  address: Joi.string().trim().max(150).optional(),
  phone_number: Joi.string().trim().max(20).pattern(/^\+998\d{9}$/).optional(),
}).required();

const updateWarehouseValidationSchema = Joi.object({
  name: Joi.string().trim().max(80).optional(),
  city: Joi.string().trim().max(60).optional(),
  address: Joi.string().trim().max(150).optional(),
  phone_number: Joi.string().trim().max(20).pattern(/^\+998\d{9}$/).optional(),
}).min(1).required();

module.exports = { warehouseValidationSchema, updateWarehouseValidationSchema };
