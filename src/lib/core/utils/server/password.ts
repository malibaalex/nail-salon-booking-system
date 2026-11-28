import { argon2, randomBytes, timingSafeEqual } from "node:crypto";

// OWASP-recommended argon2id minimum: 19 MiB, 2 passes, 1 lane
const MEMORY_KIB = 19456;
const PASSES = 2;
const PARALLELISM = 1;
const SALT_LENGTH = 16;
const TAG_LENGTH = 32;
const ARGON2_VERSION = 19; // 0x13, what Node's implementation uses

const b64 = (buf: Buffer) => buf.toString("base64").replace(/=+$/, "");

/** Derives a key from a pas sword + salt using argon2id. */
const derive = (
  password: string,
  salt: Buffer,
  memory: number,
  passes: number,
  parallelism: number,
  tagLength: number,
) =>
  new Promise<Buffer>((resolve, reject) => {
    argon2(
      "argon2id",
      {
        message: password,
        nonce: salt,
        memory,
        passes,
        parallelism,
        tagLength,
      },
      (err, key) => (err ? reject(err) : resolve(key)),
    );
  });

/** Hashes a password with a random salt, returning a PHC-format string. */
const hashPassword = async (password: string): Promise<string> => {
  const salt = randomBytes(SALT_LENGTH);
  const hash = await derive(
    password,
    salt,
    MEMORY_KIB,
    PASSES,
    PARALLELISM,
    TAG_LENGTH,
  );

  return `$argon2id$v=${ARGON2_VERSION}$m=${MEMORY_KIB},t=${PASSES},p=${PARALLELISM}$${b64(salt)}$${b64(hash)}`;
};

/** Verifies a password against a stored PHC-format hash (timing-safe). */
const verifyPassword = async (
  password: string,
  stored: string,
): Promise<boolean> => {
  // ["", "argon2id", "v=19", "m=..,t=..,p=..", salt, hash]
  const parts = stored.split("$");
  if (parts.length !== 6 || parts[1] !== "argon2id") return false;

  const params = Object.fromEntries(
    parts[3].split(",").map((kv) => kv.split("=")),
  ) as Record<string, string>;

  const memory = Number(params.m);
  const passes = Number(params.t);
  const parallelism = Number(params.p);
  if (![memory, passes, parallelism].every(Number.isInteger)) return false;

  const salt = Buffer.from(parts[4], "base64");
  const expected = Buffer.from(parts[5], "base64");

  const actual = await derive(
    password,
    salt,
    memory,
    passes,
    parallelism,
    expected.length,
  );

  return actual.length === expected.length && timingSafeEqual(actual, expected);
};

export { hashPassword, verifyPassword };
