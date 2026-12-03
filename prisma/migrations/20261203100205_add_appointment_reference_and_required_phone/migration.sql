/*
  Warnings:

  - A unique constraint covering the columns `[reference]` on the table `Appointment` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `reference` to the `Appointment` table without a default value. This is not possible if the table is not empty.
  - Made the column `customerPhone` on table `Appointment` required. This step will fail if there are existing NULL values in that column.

*/
-- DropIndex
DROP INDEX "Appointment_status_idx";

-- AlterTable
ALTER TABLE "Appointment" ADD COLUMN     "reference" TEXT NOT NULL,
ALTER COLUMN "customerPhone" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Appointment_reference_key" ON "Appointment"("reference");

-- CreateIndex
CREATE INDEX "Appointment_status_startsAt_idx" ON "Appointment"("status", "startsAt");
