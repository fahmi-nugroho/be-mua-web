import Joi from "joi";

const createPortofolioCategoryValidation = Joi.object({
  name: Joi.string().max(255).required(),
  slug: Joi.string().max(255).required(),
});

const updatePortofolioCategoryValidation = Joi.object({
  name: Joi.string().max(255).optional(),
  slug: Joi.string().max(255).optional(),
});

export {
  createPortofolioCategoryValidation,
  updatePortofolioCategoryValidation,
};
