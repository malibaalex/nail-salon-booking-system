import { PrismaClient } from "@/generated/prisma/client";
import { env } from "@/lib/core/utils/env/server";
import { PrismaPg } from "@prisma/adapter-pg";

const url =
  env.NODE_ENV === "production" ? env.DIRECT_URL! : env.DEV_DIRECT_URL!;

const adapter = new PrismaPg({ connectionString: url });

const prisma = new PrismaClient({ adapter });

export { prisma };
