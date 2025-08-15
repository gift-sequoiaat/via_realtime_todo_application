# PocketBase Setup Utils

This folder contains utility scripts to automatically set up PocketBase collections for the todo app.

## Setup Instructions

### 1. Install Dependencies

```bash
cd utils
npm install
```

### 2. Create Environment File

Create a `.env` file in the `utils` folder:

```env
# PocketBase server URL
POCKETBASE_URL=http://localhost:8080

# Admin credentials (create these in PocketBase admin panel first)
POCKETBASE_ADMIN_EMAIL=admin@example.com
POCKETBASE_ADMIN_PASSWORD=your_secure_admin_password
```

### 3. Create Admin Account

1. Start PocketBase: `./pocketbase serve --http=0.0.0.0:8080`
2. Go to http://localhost:8080/_/
3. Create your first admin account
4. Use those credentials in your `.env` file

### 4. Run Setup Script

```bash
npm run setup
```

This will:
- ✅ Create the `todos` collection with proper fields
- ✅ Add the `name` field to the `users` collection if missing
- ✅ Set up proper API rules for security
- ✅ Configure real-time subscriptions

### 5. Verify Setup

After running the script, you should see:
- ✅ Todos collection created
- ✅ Users collection updated
- ✅ API rules configured

## What the Script Creates

### Todos Collection
- `task` (text, required) - The todo text
- `completed` (bool, default: false) - Completion status
- `user` (relation to users, required) - User who owns the todo
- `created` (date, auto) - Creation timestamp

### API Rules
- Users can only access their own todos
- Authentication required for all operations
- Proper security rules for CRUD operations

## Troubleshooting

### "Failed to fetch" Error
Make sure PocketBase is running on the correct URL.

### "Invalid login credentials" Error
Check your admin email and password in the `.env` file.

### "Collection already exists" Message
This is normal - the script is idempotent and won't recreate existing collections.

## Manual Setup Alternative

If you prefer to set up collections manually:

1. Go to PocketBase Admin: http://localhost:8080/_/
2. Create a new collection called `todos`
3. Add the required fields as described above
4. Set up API rules manually

## Next Steps

After running the setup script:

1. Start your React app: `npm run dev`
2. Go to http://localhost:5173
3. Sign up for a new account
4. Start creating todos!
