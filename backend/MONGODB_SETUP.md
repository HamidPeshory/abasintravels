# MongoDB Atlas Setup Guide

## Step 1: Create Atlas Account
1. Go to https://cloud.mongodb.com
2. Sign up for a free account

## Step 2: Create Cluster
1. Click "Build a Database"
2. Choose "FREE" tier (M0)
3. Select region closest to your users
4. Click "Create"

## Step 3: Create Database User
1. Go to "Database Access" under Security
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Username: `abasin_admin`
5. Password: (generate a strong password)
6. Database User Privileges: "Read and write to any database"
7. Click "Add User"

## Step 4: Allow Network Access
1. Go to "Network Access" under Security
2. Click "Add IP Address"
3. For development: Click "Allow Access from Anywhere" (0.0.0.0/0)
4. For production: Add your server's specific IP

## Step 5: Get Connection String
1. Go to "Database" → Click "Connect"
2. Choose "Drivers"
3. Select "Node.js" and version "6.0 or later"
4. Copy the connection string

## Step 6: Update .env
Replace the MONGO_URI in backend/.env:

```
MONGO_URI=mongodb+srv://abasin_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/abasin_travels?retryWrites=true&w=majority
```

## Step 7: Verify
Run: `cd backend && npm run dev`

You should see: `✅ MongoDB Connected: cluster0.xxxxx.mongodb.net`

## Step 8: Test Form Submission
Run: `node scripts/test-inquiry.js`

This will:
1. Create a standard inquiry (Star Umrah)
2. Create an "Other" inquiry with customService
3. Fetch all inquiries to verify storage
