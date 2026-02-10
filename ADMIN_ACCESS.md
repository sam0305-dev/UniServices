# 🔐 Default Admin Credentials

## Quick Access

Your UniServices platform now comes with a **default admin account** that is automatically created when the backend server starts.

### Default Admin Login

```
Email: admin@gmail.com
Password: admin123
```

## How It Works

1. **Automatic Creation**: When you start the backend server (`npm run dev`), it automatically checks if the admin account exists
2. **One-Time Setup**: If the account doesn't exist, it creates it automatically
3. **Safe**: If the account already exists, it skips creation

## Accessing Admin Dashboard

### Step 1: Start Backend
```bash
cd backend
npm run dev
```

You'll see this message:
```
✅ MongoDB Connected Successfully
✅ Default admin user created successfully
📧 Email: admin@gmail.com
🔑 Password: admin123
⚠️  Please change the password after first login!
🚀 Server running on port 5000
```

### Step 2: Start Frontend
```bash
cd frontend
npm run dev
```

### Step 3: Login
1. Go to `http://localhost:5173/login`
2. Enter:
   - Email: `admin@gmail.com`
   - Password: `admin123`
3. Click "Sign In"

### Step 4: Access Admin Panel
1. Once logged in, navigate to `http://localhost:5173/admin`
2. You'll see the full admin dashboard!

## Admin Dashboard Features

### 📊 Statistics
- Total Users
- Total Services  
- Active Services
- Total Bookings
- Completed Bookings
- Total Revenue

### 👥 User Management
- View all users
- Activate/Deactivate accounts
- See user details and ratings

### 🛠️ Service Moderation
- View all services
- Feature/Unfeature services
- Delete inappropriate content

### 📋 Booking Oversight
- Monitor all transactions
- Track booking statuses
- View platform activity

## Security Notes

⚠️ **Important Security Recommendations:**

1. **Change Password**: After first login, update the admin password
2. **Production**: In production, use environment variables for admin credentials
3. **Delete Account**: Consider deleting this default account and creating a new one with a strong password

## Changing Admin Password

### Via Profile Page (Once Created)
1. Login as admin
2. Go to Profile
3. Update password

### Via MongoDB
```javascript
// In MongoDB shell or Compass
db.users.updateOne(
  { email: "admin@gmail.com" },
  { $set: { password: "new_hashed_password" } }
)
```

### Via API (Once Implemented)
```javascript
PUT /api/users/profile
{
  "password": "new_secure_password"
}
```

## Creating Additional Admins

You can create more admin accounts by:

1. **Register normally** via `/register`
2. **Update role in database**:
```javascript
db.users.updateOne(
  { email: "newadmin@example.com" },
  { $set: { role: "admin" } }
)
```

## Troubleshooting

### Admin Account Not Created?
- Check MongoDB connection is successful
- Check server logs for errors
- Verify `createDefaultAdmin.js` exists in `backend/utils/`

### Can't Login?
- Verify backend is running on port 5000
- Check MongoDB is connected
- Ensure credentials are exactly: `admin@gmail.com` / `admin123`

### Not Seeing Admin Dashboard?
- Verify you're logged in
- Check user role is 'admin' in database
- Navigate to `/admin` directly

## File Locations

- **Seeder Script**: `backend/utils/createDefaultAdmin.js`
- **Server Integration**: `backend/server.js`
- **Admin Dashboard**: `frontend/src/pages/AdminDashboard.jsx`
- **Admin Route Guard**: `frontend/src/components/AdminRoute.jsx`

## What Happens on Server Start

```
1. Server starts
2. Connects to MongoDB
3. Checks if admin@gmail.com exists
4. If not exists → Creates admin user
5. If exists → Skips creation
6. Server ready to accept requests
```

---

## 🎉 Quick Start Summary

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm run dev

# Browser
# 1. Go to http://localhost:5173/login
# 2. Login with admin@gmail.com / admin123
# 3. Navigate to http://localhost:5173/admin
# 4. Enjoy your admin dashboard! 🚀
```

**That's it! Your admin account is ready to use!** 👑
