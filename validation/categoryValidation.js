const Joi = require("joi");

const categoryValidationSchema = Joi.object({
  parent_id: Joi.string().hex().length(24).allow(null).optional(),
  name: Joi.string().trim().max(80).required(),
  slug: Joi.string().trim().max(80).required(),
}).required();

const updateCategoryValidationSchema = Joi.object({
  parent_id: Joi.string().hex().length(24).allow(null).optional(),
  name: Joi.string().trim().max(80).optional(),
  slug: Joi.string().trim().max(80).optional(),
}).min(1).required();

module.exports = { categoryValidationSchema, updateCategoryValidationSchema };
