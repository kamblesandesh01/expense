import jwt from "jsonwebtoken";

export interface JwtPayload {
  sub: string; // userId
}

export function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }
  return secret;
}

export function signAccessToken(userId: string) {
  const secret = getJwtSecret();
  return jwt.sign({ sub: userId } satisfies JwtPayload, secret, {
    expiresIn: "7d",
  });
}

export function verifyAccessToken(token: string) {
  const secret = getJwtSecret();
  return jwt.verify(token, secret) as JwtPayload;
}

