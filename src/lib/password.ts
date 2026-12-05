import bcrypt from "bcryptjs";

const ROUNDS = 12;

export async function hashPassword(password: string) {
  return bcrypt.hash(password, ROUNDS);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

/**
 * Password policy: at least 10 characters with a mix of letters and digits.
 * Mirrored in the client-side hint text and validated again on the server.
 */
export function passwordIssues(password: string): string[] {
  const issues: string[] = [];
  if (password.length < 10) issues.push("Use at least 10 characters");
  if (!/[a-zA-Z]/.test(password)) issues.push("Include a letter");
  if (!/[0-9]/.test(password)) issues.push("Include a number");
  return issues;
}
