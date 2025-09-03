# Personal Expense Tracker - Backend (Express + Prisma + PostgreSQL)

## Quick start (recommended)
1. create`.env` on root directory and edit here an add.
```cmd
DATABASE_URL="postgresql://postgres:pass1234gael@localhost:5432/personal_expense?schema=public"
JWT_SECRET="change_this_to_a_long_random_string"
PORT=8080
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880
```
2. Start a Postgres DB (recommended):
   - This will start Postgres on port 5432 with user/password `postgres` and DB `personal_expense`.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Generate Prisma client and run migration on terminal project root (creates tables):
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```
5. Start server:
   ```bash
   npm run dev
   ```