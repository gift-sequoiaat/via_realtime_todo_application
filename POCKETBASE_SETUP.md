# PocketBase Setup Guide

This guide explains how to set up PocketBase to work with your todo application.

## 1. Start PocketBase

Make sure PocketBase is running on port 8080:

```bash
# If using Docker
docker-compose up -d

# Or if running PocketBase directly
./pocketbase serve --http=0.0.0.0:8080
```

## 2. Access PocketBase Admin

1. Open your browser and go to: http://localhost:8080/_/
2. Create your first admin account
3. Log in to the admin panel

## 3. Create Collections

### Users Collection
The `users` collection should already exist by default. Make sure it has these fields:
- `email` (email, required, unique)
- `password` (password, required)
- `passwordConfirm` (password, required)
- `name` (text, required)

### Todos Collection
Create a new collection called `todos` with these fields:

1. **task** (text, required)
   - Type: Text
   - Required: Yes

2. **completed** (bool, default: false)
   - Type: Bool
   - Default: false

3. **user** (relation, required)
   - Type: Relation
   - Collection: users
   - Required: Yes

4. **created** (date, auto)
   - Type: Date
   - Auto: Yes

## 4. Set Up Authentication Rules

### Users Collection Rules
```javascript
// Allow users to read and update their own profile
@request.auth.id != "" && @request.auth.id = id

// Allow public registration
@request.method = "POST"
```

### Todos Collection Rules
```javascript
// Allow authenticated users to create todos for themselves
@request.auth.id != "" && @request.auth.id = user

// Allow users to read, update, and delete their own todos
@request.auth.id != "" && @request.auth.id = user
```

## 5. API Settings

In PocketBase Admin:
1. Go to Settings > API Rules
2. Make sure the collections have the proper rules set up
3. Test the API endpoints

## 6. Test the Integration

1. Start your React app: `npm run dev`
2. Go to http://localhost:5173
3. Try to sign up with a new account
4. Create some todos
5. Test real-time updates by opening multiple browser tabs

## Troubleshooting

### Common Issues

1. **CORS Errors**: Make sure PocketBase is configured to allow requests from your React app
2. **Authentication Issues**: Check that the users collection has the correct fields
3. **Real-time Not Working**: Ensure the subscription is properly set up in the TodoList component

### Debug Tips

1. Check the browser console for errors
2. Check the PocketBase admin logs
3. Verify the collection structure matches the expected schema
4. Test API endpoints directly in the PocketBase admin

## API Endpoints

Your app will use these endpoints:
- `POST /api/collections/users/auth-with-password` - Login
- `POST /api/collections/users` - Register
- `GET /api/collections/todos` - Get todos
- `POST /api/collections/todos` - Create todo
- `PATCH /api/collections/todos/{id}` - Update todo
- `DELETE /api/collections/todos/{id}` - Delete todo
