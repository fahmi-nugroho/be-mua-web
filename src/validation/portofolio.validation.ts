import Joi from "joi";

const createPortofolioValidation = Joi.object({
  title: Joi.string().max(150).required(),
  category: Joi.string().max(50).required(),
});
const updatePortofolioValidation = Joi.object({
  title: Joi.string().max(150).optional(),
  category: Joi.string().max(50).optional(),
});

export { createPortofolioValidation, updatePortofolioValidation };
