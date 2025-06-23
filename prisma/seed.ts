// ** Prisma Imports
import { prisma } from "./db";

import { seedEn } from "./seed/en";
import { seedId } from "./seed/id";
import { seedKm } from "./seed/km";
import { seedTh } from "./seed/th";
import { seedTl } from "./seed/tl";
import { seedVi } from "./seed/vi";

async function seed() {
  console.info("Clearing database table...");
  await prisma.cms.deleteMany();

  console.info("Start seeding...");

  await prisma.cms.createMany({
    data: [
      {
        lang: "en",
        ...seedEn,
      },
      {
        lang: "id",
        ...seedId,
      },
      {
        lang: "th",
        ...seedTh,
      },
      {
        lang: "km",
        ...seedKm,
      },
      {
        lang: "tl",
        ...seedTl,
      },
      {
        lang: "vi",
        ...seedVi,
      },
    ],
  });
}

seed()
  .then(async () => {
    await prisma.$disconnect();
    console.log("Seeding successfully!");
  })
  .catch(async (e) => {
    console.error("Seeding failed: ", e);
    await prisma.$disconnect();
    process.exit(1);
  });
