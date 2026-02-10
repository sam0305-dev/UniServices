# 🎯 Default Admin Account

## Automatic Setup

UniServices automatically creates a default admin account when you start the backend server for the first time.

### Default Credentials

```
Email: admin@gmail.com
Password: admin123
```

⚠️ **Security Note**: Change this password after first login in production!

## Quick Login

1. Start backend: `cd backend && npm run dev`
2. Start frontend: `cd frontend && npm run dev`
3. Go to: `http://localhost:5173/login`
4. Login with the credentials above
5. Access admin panel at: `http://localhost:5173/admin`

## How It Works

The backend automatically:
- Checks if admin account exists on startup
- Creates it if it doesn't exist
- Skips if already created
- Logs the credentials to console

You'll see this in your terminal:
```
✅ Default admin user created successfully
📧 Email: admin@gmail.com
🔑 Password: admin123
```

## For Production

In production environments:
1. Delete the default admin account
2. Create a new admin with a strong password
3. Or use environment variables for admin credentials

See `ADMIN_ACCESS.md` for complete documentation.
