import { PrismaClient } from "@/generated/prisma/client";
import { env } from "@/lib/core/utils/env/server";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: env.DIRECT_URL });

const prisma = new PrismaClient({ adapter });

export { prisma };
