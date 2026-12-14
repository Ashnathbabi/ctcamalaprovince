import { compare } from "bcryptjs";
import { getPrisma } from "../db/prisma";
import { ADMIN_ROLE } from "./roles";

const DUMMY_PASSWORD_HASH =
  "$2b$12$T3sT.gGRLDfJxdfLzOiPkOog7jymLyHApGpL9IaoyPhDyV9pcZYiG";

const USERNAME_PATTERN = /^[a-z0-9][a-z0-9._-]{1,31}$/;

function loginIdentifier(credentials) {
  const value = credentials?.username ?? credentials?.email;
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

function isEmail(value) {
  return value.includes("@") && value.length <= 254 && !value.includes(" ");
}

function bootstrapAdministrator(identifier) {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminUsername = (process.env.ADMIN_USERNAME || "admin").trim().toLowerCase();
  const passwordHash = process.env.ADMIN_PASSWORD_HASH?.trim();
  const matches = isEmail(identifier) ? adminEmail === identifier : adminUsername === identifier;

  if (!passwordHash || !matches) {
    return null;
  }

  return {
    id: "bootstrap-admin",
    email: adminEmail || "",
    username: adminUsername,
    name: process.env.ADMIN_NAME?.trim() || adminUsername,
    role: ADMIN_ROLE,
    passwordHash,
  };
}

async function findAdministrator(identifier) {
  if (process.env.DATABASE_URL) {
    const prisma = await getPrisma();
    const user = await prisma.user.findUnique({
      where: isEmail(identifier) ? { email: identifier } : { username: identifier },
      select: {
        id: true,
        email: true,
        username: true,
        name: true,
        role: true,
        passwordHash: true,
      },
    });

    if (!user?.passwordHash) {
      return null;
    }

    return user;
  }

  return bootstrapAdministrator(identifier);
}

export async function authorizeAdministrator(credentials) {
  const identifier = loginIdentifier(credentials);
  const password = typeof credentials?.password === "string" ? credentials.password : "";
  const identifierIsValid = isEmail(identifier) || USERNAME_PATTERN.test(identifier);

  if (!identifierIsValid || password.length < 8 || password.length > 72) {
    return null;
  }

  try {
    const configuredHash = process.env.ADMIN_PASSWORD_HASH?.trim();

    if (!process.env.DATABASE_URL && configuredHash && !configuredHash.startsWith("$2")) {
      console.error(
        "ADMIN_PASSWORD_HASH is not a bcrypt hash. Escape each $ as \\$ in the env file.",
      );
    }

    const administrator = await findAdministrator(identifier);
    const passwordHash = administrator?.passwordHash || DUMMY_PASSWORD_HASH;
    const passwordMatches = await compare(password, passwordHash);

    if (!administrator || !passwordMatches || administrator.role !== ADMIN_ROLE) {
      return null;
    }

    return {
      id: administrator.id,
      email: administrator.email,
      username: administrator.username || "",
      name: administrator.name || administrator.username || "Administrator",
      role: ADMIN_ROLE,
    };
  } catch (error) {
    console.error(
      "Administrator sign-in could not be verified.",
      error instanceof Error ? error.message : "Unknown error",
    );
    return null;
  }
}
