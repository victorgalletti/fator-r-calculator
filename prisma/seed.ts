import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";

const url = process.env.DATABASE_URL ?? "file:./dev.db";
const prisma = new PrismaClient({ adapter: new PrismaBetterSqlite3({ url }) });

// A few example months so a fresh database isn't empty. Fator R here ≈ 30%
// (above the 28% target), i.e. Anexo III.
const entries = [
  { year: 2026, month: 0, receitaBruta: 20000, proLabore: 6000 },
  { year: 2026, month: 1, receitaBruta: 18000, proLabore: 5400 },
  { year: 2026, month: 2, receitaBruta: 22000, proLabore: 6600 },
];

async function main() {
  // Ensure the settings singleton exists with the default tax parameters.
  await prisma.settings.upsert({
    where: { id: "singleton" },
    update: {},
    create: { id: "singleton" },
  });

  for (const e of entries) {
    await prisma.monthEntry.upsert({
      where: { year_month: { year: e.year, month: e.month } },
      update: e,
      create: e,
    });
  }
  console.log(`Seeded settings + ${entries.length} month entries.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
