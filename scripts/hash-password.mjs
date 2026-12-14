import { hash } from "bcryptjs";

const password = process.argv[2];

if (!password || password.length < 8 || password.length > 72) {
  console.error("Usage: node scripts/hash-password.mjs <password>");
  console.error("Password must be 8 to 72 characters.");
  process.exit(1);
}

const passwordHash = await hash(password, 12);
console.log(passwordHash);
