-- CreateTable
CREATE TABLE "MonthEntry" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "year" INTEGER NOT NULL,
    "month" INTEGER NOT NULL,
    "receitaBruta" REAL NOT NULL DEFAULT 0,
    "proLabore" REAL NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Settings" (
    "id" TEXT NOT NULL PRIMARY KEY DEFAULT 'singleton',
    "fatorRTarget" REAL NOT NULL DEFAULT 28,
    "inssRate" REAL NOT NULL DEFAULT 11,
    "salarioMinimo2025" REAL NOT NULL DEFAULT 1518,
    "salarioMinimo2026" REAL NOT NULL DEFAULT 1621,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "MonthEntry_year_month_key" ON "MonthEntry"("year", "month");
