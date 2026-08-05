import Joi from "joi";

const createBlockedDateValidation = Joi.object({
  startAt: Joi.date().required(),
  endAt: Joi.date().greater(Joi.ref("startAt")).required(),
  isFullDay: Joi.boolean().required(),
  reason: Joi.string().max(255).required(),
});
const updateBlockedDateValidation = Joi.object({
  startAt: Joi.date().optional(),
  endAt: Joi.date().greater(Joi.ref("startAt")).optional(),
  isFullDay: Joi.boolean().optional(),
  reason: Joi.string().max(255).optional(),
});

export { createBlockedDateValidation, updateBlockedDateValidation };
