# Setup Instructions for Kōsoku Park

## Quick Start

### 1. Install Frontend Dependencies

```bash
npm install
```

This will install:
- React 18
- React Router DOM
- Framer Motion
- Axios
- Tailwind CSS
- TypeScript
- And other dependencies

### 2. Setup Backend

```bash
cd backend
npm install
```

### 3. Setup MongoDB

Make sure MongoDB is running on your system. You can either:

**Option A: Local MongoDB**
- Install MongoDB locally
- Make sure it's running on `mongodb://localhost:27017`

**Option B: MongoDB Atlas (Cloud)**
- Create a free account at mongodb.com/atlas
- Create a cluster
- Get your connection string
- Use it in the backend `.env` file

### 4. Configure Environment Variables

**Backend (.env file in `backend/` folder):**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/kosoku-park
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

**Frontend (.env file in root folder - optional):**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 5. Start the Backend Server

```bash
cd backend
npm start
# or for development with auto-reload:
npm run dev
```

The backend will start on `http://localhost:5000`

### 6. Start the Frontend

In a new terminal window:

```bash
npm start
```

The frontend will start on `http://localhost:3000`

### 7. Access the Application

Open your browser and navigate to `http://localhost:3000`

## First Steps

1. **Register a new account** at `/register`
2. **Login** with your credentials
3. **Select a city** (Delhi, Gurgaon, or Hyderabad)
4. **Choose a mall**
5. **Select your vehicle type**
6. **Pick a parking slot**
7. **Complete payment** (simulated)
8. **Get your QR code** for entry

## Admin Access

To access the admin dashboard, you need to manually set a user's role to 'admin' in MongoDB:

1. Connect to MongoDB
2. Use the `kosoku-park` database
3. Find a user in the `users` collection
4. Update the user's `role` field to `'admin'`
5. Login with that user's credentials
6. Access `/admin` route

Example MongoDB command:
```javascript
db.users.updateOne(
  { phone: "your-phone-number" },
  { $set: { role: "admin" } }
)
```

## Troubleshooting

### Port Already in Use
If port 5000 or 3000 is already in use:
- Backend: Change `PORT` in `backend/.env`
- Frontend: React will prompt to use a different port

### MongoDB Connection Error
- Make sure MongoDB is running
- Check your connection string in `backend/.env`
- For MongoDB Atlas, ensure your IP is whitelisted

### Dependencies Not Installing
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### CORS Errors
- Make sure backend is running
- Check that `REACT_APP_API_URL` matches your backend URL

## Development Notes

- Backend uses nodemon for auto-reload in development mode
- Frontend uses React's hot reload
- Slot initialization happens automatically on first server start
- Slots are auto-released after 15 minutes if payment is not completed

