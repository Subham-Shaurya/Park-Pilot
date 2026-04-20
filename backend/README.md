# Kōsoku Park Backend

Backend server for the Kōsoku Park Smart Parking System.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/kosoku-park
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

3. Make sure MongoDB is running

4. Start the server:
```bash
npm start
# or for development
npm run dev
```

## Database Models

- **User**: Stores user information and authentication
- **ParkingSlot**: Stores parking slot information and status
- **Booking**: Stores booking records with payment and QR code data

## API Documentation

See the main README.md for API endpoint documentation.

