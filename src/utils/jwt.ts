import jwt from "jsonwebtoken";

export interface AuthPayload {
  id: number;
  email: string;
  role: string;
}

const JWT_SECRET = "jmQOnSlsH01o5032OYm5AGet49SNVNPg";

export function generateAccessToken(payload: AuthPayload) {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: "8h",
  });
}

export function verifyAccessToken(token: string): AuthPayload {
  return jwt.verify(token, JWT_SECRET) as AuthPayload;
}
