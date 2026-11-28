import { env } from "@/lib/core/utils/env/server";
import { hashPassword } from "@/lib/core/utils/server";
import { prisma } from "@/lib/database/system/db";

const main = async () => {
  const fullName = env.ADMIN_NAME;
  const email = env.ADMIN_EMAIL;
  const password = env.ADMIN_PASSWORD;

  if (!fullName || !email || !password) {
    throw new Error("ADMIN_NAME ,ADMIN_EMAIL and ADMIN_PASSWORD must be set");
  }

  const passwordHash = await hashPassword(password);

  const admin = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      fullName,
      passwordHash,
    },
  });

  console.log(`Admin ready: ${admin.email}`);
};

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect);
