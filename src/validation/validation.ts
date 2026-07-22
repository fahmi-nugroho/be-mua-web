import type { Schema } from "joi";
import { ResponseError } from "../error/response-error.js";

const validate = (schema: Schema, request: any) => {
  const result = schema.validate(request, {
    abortEarly: false,
    allowUnknown: false,
  });
  if (result.error) {
    throw new ResponseError(400, result.error.message);
  } else {
    return result.value;
  }
};

export { validate };
