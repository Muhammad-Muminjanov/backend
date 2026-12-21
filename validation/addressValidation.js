const Joi = require("joi");

const addressValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).required(),
  city: Joi.string().trim().max(60).required(),
  district: Joi.string().trim().max(60).optional(),
  street: Joi.string().trim().max(120).required(),
  house_number: Joi.string().trim().max(10).optional(),
  postal_code: Joi.string().trim().max(10).optional(),
  is_default: Joi.boolean().optional(),
}).required();

const updateAddressValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).optional(),
  city: Joi.string().trim().max(60).optional(),
  district: Joi.string().trim().max(60).optional(),
  street: Joi.string().trim().max(120).optional(),
  house_number: Joi.string().trim().max(10).optional(),
  postal_code: Joi.string().trim().max(10).optional(),
  is_default: Joi.boolean().optional(),
}).min(1).required();

module.exports = { addressValidationSchema, updateAddressValidationSchema };
