-- AlterTable
ALTER TABLE "branch_assignments" ADD COLUMN     "isPrimary" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "transferReason" TEXT;
