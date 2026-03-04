// Netlify serverless function for authentication
// Handles: POST /register, POST /login, GET /me

import type { Context } from "@netlify/functions";
import { neon } from "@neondatabase/serverless";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

function getDb() {
  const url = process.env.NETLIFY_DATABASE_URL || process.env.DATABASE_URL;
  if (!url) throw new Error("Database URL not configured");
  return neon(url);
}

const getJwtSecret = () =>
  process.env.JWT_SECRET || "neovation-default-secret-change-me";

async function ensureUsersTable() {
  const sql = getDb();
  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      username VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    )
  `;
}

function json(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    },
  });
}

async function handleRegister(req: Request) {
  const { username, password } = await req.json();

  if (!username || !password) {
    return json({ error: "Username and password are required" }, 400);
  }
  if (password.length < 6) {
    return json({ error: "Password must be at least 6 characters" }, 400);
  }

  const sql = getDb();
  await ensureUsersTable();

  const existing = await sql`SELECT id FROM users WHERE username = ${username}`;
  if (existing.length > 0) {
    return json({ error: "Username already exists" }, 409);
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const result = await sql`
    INSERT INTO users (username, password_hash)
    VALUES (${username}, ${passwordHash})
    RETURNING id, username
  `;

  const user = result[0];
  const token = jwt.sign(
    { userId: user.id, username: user.username },
    getJwtSecret(),
    { expiresIn: "24h" }
  );

  return json({ token, user: { id: user.id, username: user.username } }, 201);
}

async function handleLogin(req: Request) {
  const { username, password } = await req.json();

  if (!username || !password) {
    return json({ error: "Username and password are required" }, 400);
  }

  const sql = getDb();
  await ensureUsersTable();

  const result = await sql`SELECT id, username, password_hash FROM users WHERE username = ${username}`;
  if (result.length === 0) {
    return json({ error: "Invalid username or password" }, 401);
  }

  const user = result[0];
  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    return json({ error: "Invalid username or password" }, 401);
  }

  const token = jwt.sign(
    { userId: user.id, username: user.username },
    getJwtSecret(),
    { expiresIn: "24h" }
  );

  return json({ token, user: { id: user.id, username: user.username } });
}

async function handleMe(req: Request) {
  const authHeader = req.headers.get("authorization");
  const token = authHeader?.split(" ")[1];

  if (!token) {
    return json({ error: "Access token required" }, 401);
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret()) as {
      userId: number;
      username: string;
    };
    return json({ user: { id: decoded.userId, username: decoded.username } });
  } catch {
    return json({ error: "Invalid or expired token" }, 403);
  }
}

export default async (req: Request, context: Context) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      },
    });
  }

  // Parse the path — Netlify strips the /api/auth/ prefix via the redirect
  const url = new URL(req.url);
  const path = url.pathname;

  // The redirect maps /api/auth/* → /.netlify/functions/auth/*
  // So the path here will be /.netlify/functions/auth/register, etc.
  const segment = path.split("/").pop();

  try {
    if (segment === "register" && req.method === "POST") {
      return await handleRegister(req);
    }
    if (segment === "login" && req.method === "POST") {
      return await handleLogin(req);
    }
    if (segment === "me" && req.method === "GET") {
      return await handleMe(req);
    }

    return json({ error: "Not found" }, 404);
  } catch (err: any) {
    console.error("Auth function error:", err);
    return json({ error: err.message || "Internal server error" }, 500);
  }
};
