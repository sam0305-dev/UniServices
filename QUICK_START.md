# UniServices - Quick Start Guide

## 🚀 Get Running in 5 Minutes

### Step 1: MongoDB Atlas (2 minutes)
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create a free account
3. Create a free cluster (M0)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace `<password>` with your database user password
7. Paste into `backend/.env` as `MONGODB_URI`

### Step 2: Backend (1 minute)
```bash
cd backend
npm install
npm run dev
```
✅ Backend should be running on http://localhost:5000

### Step 3: Frontend (2 minutes)
```bash
cd frontend
npm install react-router-dom axios
npm run dev
```
✅ Frontend should be running on http://localhost:5173

---

## 📝 Quick Test

### Test Backend API
Open browser: http://localhost:5000/api/health
Should see: `{"status":"OK","message":"UniServices API is running"}`

### Test Frontend
Open browser: http://localhost:5173
Should see the landing page

---

## 🎯 First User Journey

1. Click "Get Started Free" on landing page
2. Fill registration form
3. Login with credentials
4. Browse dashboard (once created)
5. Create a service
6. View your service

---

## 🔧 Common Issues

### MongoDB Connection Error
- Check your connection string in `backend/.env`
- Ensure IP is whitelisted (use 0.0.0.0/0 for development)
- Verify database user credentials

### CORS Error
- Backend must be running on port 5000
- Frontend must be running on port 5173
- Check `backend/server.js` has `cors()` middleware

### Port Already in Use
**Backend (5000):**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill
```

**Frontend (5173):**
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5173 | xargs kill
```

---

## 📂 Project Structure

```
UniServices/
├── backend/                 # Node.js + Express API
│   ├── models/             # MongoDB models
│   ├── routes/             # API endpoints
│   ├── middleware/         # Auth middleware
│   ├── server.js           # Main server file
│   └── .env                # Environment variables
│
├── frontend/               # React + Vite
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context
│   │   ├── utils/         # API utilities
│   │   ├── index.css      # Design system
│   │   └── App.jsx        # Main app
│   └── .env               # Frontend env vars
│
├── README.md              # Project overview
├── SETUP_GUIDE.md         # Detailed setup
└── PROJECT_SUMMARY.md     # What's built
```

---

## 🎨 Design System Quick Reference

### Colors
```css
--primary-blue: #2563eb
--primary-green: #10b981
--gray-100: #f3f4f6
--gray-900: #111827
```

### Buttons
```jsx
<button className="btn btn-primary">Primary</button>
<button className="btn btn-secondary">Secondary</button>
<button className="btn btn-outline">Outline</button>
```

### Cards
```jsx
<div className="card">
  <div className="card-header">
    <h3 className="card-title">Title</h3>
  </div>
  <div className="card-body">Content</div>
</div>
```

### Forms
```jsx
<div className="form-group">
  <label className="form-label">Label</label>
  <input className="form-input" />
</div>
```

---

## 🔐 API Authentication

### Register
```javascript
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@university.edu",
  "password": "password123"
}
```

### Login
```javascript
POST /api/auth/login
{
  "email": "john@university.edu",
  "password": "password123"
}
```

### Protected Requests
```javascript
headers: {
  'Authorization': 'Bearer YOUR_JWT_TOKEN'
}
```

---

## 📋 Next Steps

1. ✅ Backend running
2. ✅ Frontend running
3. 🔲 Create AuthContext (see SETUP_GUIDE.md)
4. 🔲 Create route guards (see SETUP_GUIDE.md)
5. 🔲 Update App.jsx with routing
6. 🔲 Create Dashboard page
7. 🔲 Create remaining pages

---

## 💡 Pro Tips

1. **Use the design system** - All classes are in `index.css`
2. **Check API utils** - All endpoints ready in `utils/api.js`
3. **Follow patterns** - Login/Register pages show the pattern
4. **Test as you go** - Use Postman for API testing
5. **Read the docs** - All guides are comprehensive

---

## 🆘 Need Help?

1. Check `PROJECT_SUMMARY.md` for what's built
2. Check `SETUP_GUIDE.md` for detailed code
3. Check `README.md` for API documentation
4. Check backend routes for endpoint details

---

## ✨ You're Ready!

Everything is set up. The backend is production-ready. The frontend foundation is solid. Just create the remaining pages following the established patterns.

**Happy coding! 🚀**
