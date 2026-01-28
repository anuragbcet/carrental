-- CreateEnum
CREATE TYPE "Status" AS ENUM ('BOOKED', 'COMPLETED', 'CANCELLED');

-- AlterTable
ALTER TABLE "Bookings" ADD COLUMN     "status" "Status" NOT NULL DEFAULT 'BOOKED';
