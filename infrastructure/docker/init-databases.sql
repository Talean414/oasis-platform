-- 1. Create Main Databases
CREATE DATABASE oasis_employee;
CREATE DATABASE oasis_inventory;
CREATE DATABASE oasis_order;
CREATE DATABASE oasis_pricing;
CREATE DATABASE oasis_notification;

-- 2. Create Shadow Databases (For Prisma Migrations)
CREATE DATABASE oasis_employee_shadow;
CREATE DATABASE oasis_inventory_shadow;
CREATE DATABASE oasis_order_shadow;
CREATE DATABASE oasis_pricing_shadow;
CREATE DATABASE oasis_notification_shadow;

-- 3. Enable UUID Extension for ALL Databases
-- Connect and enable for Main DBs
\c oasis_auth
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
\c oasis_employee
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
\c oasis_inventory
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
\c oasis_order
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
\c oasis_pricing
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
\c oasis_notification
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Connect and enable for Shadow DBs
\c oasis_employee_shadow
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
\c oasis_inventory_shadow
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
\c oasis_order_shadow
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
\c oasis_pricing_shadow
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
\c oasis_notification_shadow
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
