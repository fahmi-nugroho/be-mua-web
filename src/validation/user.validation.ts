import Joi from "joi";

const createUserValidation = Joi.object({
  fullName: Joi.string().max(150).required(),
  email: Joi.string().email().max(150).required(),
  password: Joi.string().min(8).max(150).required(),
  role: Joi.string().max(150).required(),
});

const updateUserValidation = Joi.object({
  fullName: Joi.string().max(150).optional(),
  email: Joi.string().email().max(150).optional(),
  password: Joi.string().min(8).max(150).optional(),
  role: Joi.string().max(150).optional(),
});

export { createUserValidation, updateUserValidation };
