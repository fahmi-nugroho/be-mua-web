import Joi from "joi";

const createPortofolioValidation = Joi.object({
  categoryId: Joi.number().required(),
  title: Joi.string().max(150).required(),
  description: Joi.string().required(),
  isPublished: Joi.boolean().required(),
});
const updatePortofolioValidation = Joi.object({
  categoryId: Joi.number().optional(),
  title: Joi.string().max(150).optional(),
  description: Joi.string().optional(),
  isPublished: Joi.boolean().optional(),
});

export { createPortofolioValidation, updatePortofolioValidation };
