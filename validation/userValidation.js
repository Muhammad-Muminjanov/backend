const Joi = require("joi");

const registerValidationSchema = Joi.object({
  first_name: Joi.string().trim().max(50).required(),
  last_name: Joi.string().trim().max(50).required(),
  email: Joi.string().trim().max(120).email().lowercase().required(),
  phone_number: Joi.string().trim().max(20).pattern(/^\+998\d{9}$/).required(),
  password: Joi.string().min(8).max(30).pattern(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).+$/).required(),
  birth_date: Joi.date().iso().optional(),
  is_active: Joi.boolean().optional(),
}).required();

const updateValidationSchema = Joi.object({
  first_name: Joi.string().trim().max(50).optional(),
  last_name: Joi.string().trim().max(50).optional(),
  email: Joi.string().trim().max(120).email().lowercase().optional(),
  phone_number: Joi.string().trim().max(20).pattern(/^\+998\d{9}$/).optional(),
  password: Joi.string().min(8).max(30).pattern(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).+$/).optional(),
  birth_date: Joi.date().iso().optional(),
  is_active: Joi.boolean().optional(),
}).min(1).required();

const loginValidationSchema = Joi.object({
  email: Joi.string().trim().max(120).email().lowercase().required(),
  password: Joi.string().required(),
}).required();

module.exports = { registerValidationSchema, updateValidationSchema, loginValidationSchema };
