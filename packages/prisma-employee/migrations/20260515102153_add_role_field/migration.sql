DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_type
    WHERE typname = 'BranchRole'
  ) THEN
    CREATE TYPE "BranchRole" AS ENUM (
      'EMPLOYEE',
      'MANAGER',
      'SUPER_ADMIN',
      'BRANCH_ADMIN'
    );
  END IF;
END
$$;

-- Alter column safely using explicit cast
ALTER TABLE "branch_assignments"
ALTER COLUMN "role"
TYPE "BranchRole"
USING ("role"::"BranchRole");
