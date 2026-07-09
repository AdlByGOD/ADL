# ADL Database Setup Guide

## Step 1: Create Supabase Account & Database

### 1.1 Sign Up
1. Go to https://supabase.com
2. Click "Start your project"
3. Sign up with email or GitHub
4. Create a new organization

### 1.2 Create a New Project
1. Click "New Project"
2. Fill in project details:
   - **Name:** adl-car-detailing
   - **Database Password:** (create strong password, save it!)
   - **Region:** Choose closest to your location (e.g., Africa - South Africa for Kenya)
3. Click "Create new project"
4. Wait for project to initialize (5-10 minutes)

### 1.3 Get Connection String
1. Go to Project Settings (gear icon)
2. Click "Database"
3. Under "Connection String", select "URI"
4. Copy the full connection string
5. It should look like:
```
postgresql://postgres:[PASSWORD]@db.[PROJECT-ID].supabase.co:5432/postgres
```

### 1.4 Update Your .env.local
```bash
# Copy the connection string you got from Supabase
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@db.YOUR_PROJECT_ID.supabase.co:5432/postgres"
```

## Step 2: Run Database Migrations Locally

```bash
# Install dependencies if you haven't
npm install

# Run Prisma migrations to create tables
npx prisma migrate dev --name init

# This will:
# - Connect to your Supabase database
# - Create all tables (users, services, bookings, payments, reviews)
# - Create a migration file
# - Generate Prisma client
```

## Step 3: Test Database Connection

```bash
# Run development server
npm run dev

# Test the connection by:
# 1. Going to http://localhost:3000/auth/register
# 2. Creating a test account
# 3. Check Supabase dashboard if user was created
```

## Step 4: Verify Tables in Supabase

1. Go to Supabase Dashboard
2. Click "Table Editor" in left sidebar
3. You should see:
   - `User`
   - `Service`
   - `Booking`
   - `Payment`
   - `Review`

## Backup & Security

### Enable Backups
1. Go to Project Settings
2. Backups section
3. Backups are automatic daily
4. You can download backups manually

### Environment Variables to Save
```bash
# Save these in a secure location
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@db.YOUR_PROJECT_ID.supabase.co:5432/postgres
SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
SUPABASE_KEY=YOUR_ANON_KEY  # From Settings > API
```

## Troubleshooting

### Connection Refused
- Check DATABASE_URL is correct
- Verify IP whitelist in Supabase (usually auto-added)
- Check password is correct

### Migrations Failed
```bash
# Reset database (WARNING: deletes all data)
npx prisma migrate reset

# Then rerun migrations
npx prisma migrate dev
```

---

**Next:** Go to MPESA_SETUP.md for M-Pesa Daraja configuration
