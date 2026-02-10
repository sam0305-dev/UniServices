# UniServices - Student-to-Student Micro-Service Marketplace

A modern MERN stack platform where students can offer and request micro-services such as resume review, coding help, tutoring, and more.

## 🚀 Features

### User Features
- **Authentication**: Secure registration and login system
- **Profile Management**: Create and customize your profile with skills, bio, and photo (uses UI Avatars for automatic avatars)
- **Service Discovery**: Browse and search services by category, price, and rating
- **Service Management**: Create, edit, and delete your service listings
- **Booking System**: Request services and track booking status
- **Reviews & Ratings**: Rate and review completed services
- **Messaging**: Communicate with service providers/buyers

### Admin Features
- **Dashboard**: View platform statistics and analytics
- **User Management**: View and manage user accounts
- **Service Moderation**: Remove inappropriate listings
- **Featured Services**: Highlight quality services

## 🛠️ Tech Stack

### Backend
- **Node.js** & **Express.js** - Server framework
- **MongoDB Atlas** - Cloud database
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Mongoose** - ODM

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Context API** - State management

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key
NODE_ENV=development
```

4. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 📁 Project Structure

```
UniServices/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Service.js
│   │   └── Booking.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── services.js
│   │   ├── bookings.js
│   │   └── admin.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── context/
    │   ├── utils/
    │   └── App.js
    └── package.json
```

## 🎨 Service Categories

- Resume Help
- Coding Help
- Tutoring
- Design
- Presentation
- Assignment Formatting
- Writing
- Translation
- Other

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Services
- `GET /api/services` - Get all services (with filters)
- `GET /api/services/:id` - Get single service
- `POST /api/services` - Create service (auth required)
- `PUT /api/services/:id` - Update service (auth required)
- `DELETE /api/services/:id` - Delete service (auth required)

### Bookings
- `GET /api/bookings` - Get user bookings (auth required)
- `GET /api/bookings/:id` - Get single booking (auth required)
- `POST /api/bookings` - Create booking (auth required)
- `PUT /api/bookings/:id/status` - Update booking status (auth required)
- `POST /api/bookings/:id/review` - Add review (auth required)
- `POST /api/bookings/:id/message` - Send message (auth required)

### Admin
- `GET /api/admin/stats` - Get platform statistics (admin only)
- `GET /api/admin/users` - Get all users (admin only)
- `GET /api/admin/services` - Get all services (admin only)
- `DELETE /api/admin/services/:id` - Delete service (admin only)

## 🎯 Usage

1. **Register/Login**: Create an account or login
2. **Browse Services**: Explore available services on the dashboard
3. **Create Service**: Offer your skills to other students
4. **Book Service**: Request a service from a provider
5. **Track Progress**: Monitor your bookings and service requests
6. **Leave Reviews**: Rate and review completed services

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected routes and API endpoints
- Input validation and sanitization
- Role-based access control

## 🌟 Future Enhancements

- Real-time notifications
- Advanced search with filters
- Payment integration
- File upload for service deliverables
- Chat system with real-time messaging
- Email notifications
- Mobile app

## 📄 License

This project is licensed under the ISC License.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support, email support@uniservices.com or create an issue in the repository.

---

Built with ❤️ for students, by students
