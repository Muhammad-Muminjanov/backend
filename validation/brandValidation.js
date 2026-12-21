const Joi = require("joi");

const brandValidationSchema = Joi.object({
  name: Joi.string().trim().max(80).required(),
  country: Joi.string().trim().max(60).optional(),
  website: Joi.string().trim().max(120).optional(),
}).required();

const updateBrandValidationSchema = Joi.object({
  name: Joi.string().trim().max(80).optional(),
  country: Joi.string().trim().max(60).optional(),
  website: Joi.string().trim().max(120).optional(),
}).min(1).required();

module.exports = { brandValidationSchema, updateBrandValidationSchema };
