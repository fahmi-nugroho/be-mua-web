import { ResponseError } from "../error/response-error.ts";
import { loginValidation } from "../validation/auth.validation.ts";
import { validate } from "../validation/validation.ts";

const login = async (request: any) => {
  const loginRequest = validate(loginValidation, request);

  if (loginRequest.username != "wandana" || loginRequest.password != "admin123")
    throw new ResponseError(401, "Username or password wrong");

  return "Selamat datang Wandana";
};

export default {
  login,
};
