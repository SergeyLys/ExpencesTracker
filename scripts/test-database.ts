import "dotenv/config";
import prisma from "../lib/prisma";

async function testDatabase() {
  console.log("Testing Prisma Postgres connection...\n");

  try {
    console.log("Connected to database!");

    console.log("\nCreating a test user...");
    const newUser = await prisma.user.create({
      data: {
        email: "demo@example.com",
        name: "Demo User",
      },
    });
    console.log("Created user:", newUser);

    console.log("\nFetching all users...");
    const allUsers = await prisma.user.findMany();
    console.log(`Found ${allUsers.length} user(s):`);
    allUsers.forEach((user) => {
      console.log(` - ${user.name} (${user.email})`);
    });

    console.log("\nAll tests passed.\n");
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

testDatabase();
