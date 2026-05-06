import { RequestHandler } from "express";
import { z } from "zod";
import {
  AuthResponse,
  AuthUser,
  LoginRequest,
  SignupRequest,
} from "@shared/api";
import { ensureDbConnection } from "../db";
import { UserModel } from "../models/User";
import bcrypt from "bcryptjs";
import { signAccessToken, verifyAccessToken } from "../auth/jwt";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const signupSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
});

const toAuthUser = (user: {
  _id: { toString: () => string };
  fullName: string;
  email: string;
  role: "user" | "admin";
}): AuthUser => ({
  id: user._id.toString(),
  fullName: user.fullName,
  email: user.email,
  role: user.role,
});

const ensureDemoUser = async () => {
  const hashed = await bcrypt.hash("demo123", 10);
  await UserModel.updateOne(
    { email: "demo@example.com" },
    {
      $set: {
        fullName: "Demo User",
        email: "demo@example.com",
        password: hashed,
        role: "user",
      },
    },
    { upsert: true },
  );
};

const extractToken = (authHeader?: string) => {
  if (!authHeader) return null;
  const [scheme, token] = authHeader.split(" ");
  if (scheme !== "Bearer" || !token) return null;
  return token;
};

export const handleLogin: RequestHandler = (req, res) => {
  return (async () => {
    await ensureDbConnection();
    await ensureDemoUser();

  const parsed = loginSchema.safeParse(req.body as LoginRequest);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid login request" });
  }

  const user = await UserModel.findOne(
    { email: parsed.data.email.toLowerCase() },
    { fullName: 1, email: 1, role: 1, password: 1 },
  ).lean();
  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }
  const isBcryptHash = typeof user.password === "string" && user.password.startsWith("$2");
  const ok = isBcryptHash
    ? await bcrypt.compare(parsed.data.password, user.password)
    : user.password === parsed.data.password;
  if (!ok) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  // Auto-migrate legacy plaintext passwords to bcrypt.
  if (!isBcryptHash) {
    await UserModel.updateOne(
      { _id: user._id },
      { $set: { password: await bcrypt.hash(parsed.data.password, 10) } },
    );
  }

  const response: AuthResponse = {
    token: signAccessToken(user._id.toString()),
    user: toAuthUser({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    }),
  };
  return res.status(200).json(response);
  })().catch((err) => {
    const message = err instanceof Error ? err.message : "Login failed";
    const isDb =
      typeof message === "string" &&
      (message.includes("MONGODB_URI") ||
        message.includes("ECONN") ||
        message.includes("querySrv") ||
        message.includes("ENOTFOUND"));
    if (isDb) {
      return res.status(503).json({
        message: `Database not ready: ${message}`,
      });
    }
    return res.status(500).json({ message });
  });
};

export const handleSignup: RequestHandler = (req, res) => {
  return (async () => {
    await ensureDbConnection();
    await ensureDemoUser();

    const parsed = signupSchema.safeParse(req.body as SignupRequest);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid signup request" });
    }

    const email = parsed.data.email.toLowerCase();

    const exists = await UserModel.exists({ email });
    if (exists) {
      return res.status(409).json({ message: "Email already registered" });
    }

    const created = await UserModel.create({
      fullName: parsed.data.fullName,
      email,
      password: await bcrypt.hash(parsed.data.password, 10),
      role: "user",
    });

    const response: AuthResponse = {
      token: signAccessToken(created._id.toString()),
      user: toAuthUser({
        _id: created._id,
        fullName: created.fullName,
        email: created.email,
        role: created.role,
      }),
    };
    return res.status(201).json(response);
  })().catch((err) => {
    const message = err instanceof Error ? err.message : "Signup failed";
    const isDb =
      typeof message === "string" &&
      (message.includes("MONGODB_URI") ||
        message.includes("ECONN") ||
        message.includes("querySrv") ||
        message.includes("ENOTFOUND"));
    if (isDb) {
      return res.status(503).json({
        message: `Database not ready: ${message}`,
      });
    }
    return res.status(500).json({ message });
  });
};

export const handleMe: RequestHandler = (req, res) => {
  return (async () => {
    await ensureDbConnection();
    await ensureDemoUser();

  const token = extractToken(req.headers.authorization);
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  let userId: string;
  try {
    userId = verifyAccessToken(token).sub;
  } catch {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const user = await UserModel.findById(userId, {
    fullName: 1,
    email: 1,
    role: 1,
  }).lean();
  if (!user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  return res.status(200).json({
    user: toAuthUser({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    }),
  });
  })().catch((err) => {
    const message = err instanceof Error ? err.message : "Failed to fetch user";
    const isDb =
      typeof message === "string" &&
      (message.includes("MONGODB_URI") ||
        message.includes("ECONN") ||
        message.includes("querySrv") ||
        message.includes("ENOTFOUND"));
    if (isDb) {
      return res.status(503).json({
        message: `Database not ready: ${message}`,
      });
    }
    return res.status(500).json({ message });
  });
};
