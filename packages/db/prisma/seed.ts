import { randomBytes, randomUUID, scrypt } from "node:crypto";
import { promisify } from "node:util";

import prisma from "@better-ai-starter/db";

const scryptAsync = promisify(scrypt);

/**
 * Hash password using scrypt (same as better-auth)
 * Format: salt.hash (both base64 encoded)
 */
async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const hash = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${salt.toString("base64")}.${hash.toString("base64")}`;
}

async function main() {
  console.log("🌱 Seeding database...");

  const testEmail = "demo@example.com";
  const testPassword = "Demo123!";
  const testName = "Demo User";
  const userId = randomUUID();

  // Hash the password
  const hashedPassword = await hashPassword(testPassword);

  // Upsert test user
  const user = await prisma.user.upsert({
    where: { email: testEmail },
    update: {
      name: testName,
      emailVerified: true,
      updatedAt: new Date(),
    },
    create: {
      id: userId,
      email: testEmail,
      name: testName,
      emailVerified: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  });

  console.log(`✅ Created/updated user: ${user.email}`);

  // Upsert account for email/password authentication
  await prisma.account.upsert({
    where: {
      id: `${user.id}-credential`,
    },
    update: {
      password: hashedPassword,
      updatedAt: new Date(),
    },
    create: {
      id: `${user.id}-credential`,
      userId: user.id,
      accountId: user.id,
      providerId: "credential",
      password: hashedPassword,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  });

  console.log(`✅ Created/updated account for: ${user.email}`);
  console.log("\n📧 Test credentials:");
  console.log(`   Email: ${testEmail}`);
  console.log(`   Password: ${testPassword}`);
  console.log("\n✨ Seeding completed successfully!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("❌ Error seeding database:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
