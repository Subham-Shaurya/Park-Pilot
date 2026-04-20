# Park Pilot

# Park Pilot - Smart Parking Simulation

A modern, full-stack Smart Parking Management System built with the MERN stack. Experience seamless parking reservations with real-time slot availability, QR code entry, and beautiful animations.

![Park Pilot](https://img.shields.io/badge/MERN-Stack-brightgreen)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-brightgreen)

## ✨ Features

### Frontend
- 🎨 **Modern UI** - Beautiful, responsive design with Tailwind CSS and glassmorphism effects
- 🎭 **Smooth Animations** - Powered by Framer Motion for delightful user experience
- 🏙️ **City Selection** - Choose from 10 major Indian Cities
- 🏬 **Mall Selection** - Real-time parking availability by mall
- 🚗 **Vehicle Types** - Support for Bike, Car, SUV, and EV
- 📍 **Slot Assignment** - Visual slot selection with basement (B1, B2) information
- 💳 **Payment Simulation** - Secure payment processing simulation
- 📱 **QR Code Generation** - Generate QR codes for entry scanning
- 🔐 **JWT Authentication** - Secure user registration and login
- 👨‍💼 **Admin Dashboard** - View analytics, occupancy, and revenue

### Backend
- 🚀 **RESTful APIs** - Clean, well-structured API endpoints
- 🔒 **JWT Authentication** - Secure token-based authentication
- 📊 **MongoDB Models** - User, ParkingSlot, and Booking schemas
- ⏱️ **Auto-Release** - Automatic slot release after reservation timeout
- 📈 **Admin APIs** - Dashboard statistics and analytics
- 🎫 **QR Code Generation** - Server-side QR code creation

## 🛠️ Tech Stack

### Frontend
- React 18 with TypeScript
- React Router DOM for routing
- Tailwind CSS for styling
- Framer Motion for animations
- Axios for API calls
- QRCode.react for QR code display

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt for password hashing
- QRCode library for QR generation
- CORS enabled

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd cipherschool
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/kosoku-park
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

Start the backend server:

```bash
npm start
# or for development with auto-reload
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal and navigate to the root directory:

```bash
npm install
```

Create a `.env` file in the root directory (optional):

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 📁 Project Structure

```
park-karo/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── ParkingSlot.js
│   │   └── Booking.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── slots.js
│   │   ├── bookings.js
│   │   └── admin.js
│   ├── middleware/
│   │   └── auth.js
│   ├── utils/
│   │   └── initializeSlots.js
│   ├── server.js
│   └── package.json
├── src/
│   ├── components/
│   │   └── ProtectedRoute.tsx
│   ├── context/
│   │   └── AuthContext.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Malls.tsx
│   │   ├── VehicleSelection.tsx
│   │   ├── SlotSelection.tsx
│   │   ├── Payment.tsx
│   │   └── AdminDashboard.tsx
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   └── api.ts
│   ├── App.tsx
│   ├── index.tsx
│   └── index.css
└── package.json
```

## 🎯 Usage

### User Flow

1. **Register/Login** - Create an account or login with existing credentials
2. **Select City** - Choose from 10 major Indian Cities
3. **Choose Mall** - Select a mall in your chosen city
4. **Vehicle Type** - Select your vehicle type (Bike, Car, SUV, EV)
5. **Select Slot** - Choose an available slot from Basement B1 or B2
6. **Payment** - Complete the payment simulation
7. **QR Code** - Receive QR code for entry scanning

### Admin Dashboard

- Access at `/admin` (requires admin role)
- View real-time statistics
- Monitor slot occupancy
- Track daily revenue
- View occupancy by vehicle type and mall

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user (protected)

### Slots
- `GET /api/slots/available` - Get available slots by mall and vehicle type
- `POST /api/slots/reserve` - Reserve a parking slot (protected)

### Bookings
- `POST /api/bookings/payment` - Complete payment and generate QR (protected)
- `GET /api/bookings/my-bookings` - Get user's bookings (protected)
- `GET /api/bookings/:id` - Get booking by ID (protected)
- `POST /api/bookings/exit` - Record exit and calculate fee (protected)

### Admin
- `GET /api/admin/dashboard` - Get dashboard stats (admin only)
- `GET /api/admin/bookings` - Get all bookings (admin only)
- `GET /api/admin/slots` - Get all slots (admin only)

## 🎨 Features in Detail

### Real-time Slot Availability
- Slots refresh every 5 seconds
- Automatic release of expired reservations (15 minutes)
- Visual indicators for available/occupied slots

### QR Code Entry
- QR codes generated after successful payment
- Contains booking information for scanning
- Valid for the duration of the parking session

### Auto-Release Mechanism
- Slots reserved for 15 minutes
- Automatically released if payment not completed
- Prevents slot hoarding

## 🧪 Testing

To test the application:

1. Register a new user
2. Select a city and mall
3. Choose a vehicle type
4. Reserve a slot
5. Complete payment
6. View QR code
7. (Optional) Create an admin user in the database to access admin dashboard

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/kosoku-park
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 🐛 Troubleshooting

- **MongoDB Connection Error**: Ensure MongoDB is running and the connection string is correct
- **CORS Issues**: Check that the backend CORS middleware is configured correctly
- **Authentication Errors**: Verify JWT_SECRET is set in backend .env
- **Slot Initialization**: Slots are automatically initialized on server start if the database is empty

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built with the MERN stack
- UI inspired by modern glassmorphism design

---

Made with ❤️ using React, Node.js, Express, and MongoDB
