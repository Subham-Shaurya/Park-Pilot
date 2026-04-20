# How to View MongoDB Data for Kōsoku Park

There are several ways to view your MongoDB data. Here are the most common methods:

## Method 1: MongoDB Compass (Recommended - GUI Tool)

MongoDB Compass is a free GUI tool that makes it easy to view and manage your data.

### Installation:
1. Download MongoDB Compass from: https://www.mongodb.com/try/download/compass
2. Install it on your computer

### Connection:
1. Open MongoDB Compass
2. In the connection string field, enter:
   ```
   mongodb://localhost:27017
   ```
3. Click "Connect"
4. In the left sidebar, you'll see your databases
5. Click on `kosoku-park` database
6. You'll see collections:
   - `users` - All registered users
   - `parkingslots` - All parking slots
   - `bookings` - All bookings made by users

### Viewing Data:
- Click on any collection to see all documents
- Use filters to search for specific data
- Click on any document to view/edit it
- Use the Schema tab to see the structure of your data

---

## Method 2: MongoDB Shell (mongosh) - Command Line

If you have MongoDB installed, you can use the MongoDB shell.

### Connect:
```bash
mongosh
# or if you need to specify connection
mongosh mongodb://localhost:27017
```

### View Databases:
```javascript
show dbs
```

### Select Database:
```javascript
use kosoku-park
```

### View Collections:
```javascript
show collections
```

### View All Documents in a Collection:
```javascript
// View all users
db.users.find().pretty()

// View all parking slots
db.parkingslots.find().pretty()

// View all bookings
db.bookings.find().pretty()
```

### Useful Queries:

```javascript
// Count documents
db.users.countDocuments()
db.parkingslots.countDocuments()
db.bookings.countDocuments()

// Find specific user by phone
db.users.find({ phone: "1234567890" }).pretty()

// Find available slots
db.parkingslots.find({ status: "available" }).pretty()

// Find active bookings
db.bookings.find({ status: "active" }).pretty()

// Find bookings for a specific user (by phone number)
// First get user ID:
let user = db.users.findOne({ phone: "1234567890" })
db.bookings.find({ userId: user._id }).pretty()

// Make a user an admin
db.users.updateOne(
  { phone: "YOUR_PHONE_NUMBER" },
  { $set: { role: "admin" } }
)
```

---

## Method 3: Create a Simple Node.js Script

Create a file called `view-data.js` in your project root:

```javascript
const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb://localhost:27017/kosoku-park';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    
    // Define schemas (simplified)
    const userSchema = new mongoose.Schema({}, { strict: false });
    const slotSchema = new mongoose.Schema({}, { strict: false });
    const bookingSchema = new mongoose.Schema({}, { strict: false });
    
    const User = mongoose.model('User', userSchema, 'users');
    const ParkingSlot = mongoose.model('ParkingSlot', slotSchema, 'parkingslots');
    const Booking = mongoose.model('Booking', bookingSchema, 'bookings');
    
    // View all users
    User.find().then(users => {
      console.log('\n=== USERS ===');
      console.log(`Total Users: ${users.length}`);
      users.forEach(user => {
        console.log(`- ${user.name} (${user.phone}) - Role: ${user.role || 'user'}`);
      });
    });
    
    // View parking slots
    ParkingSlot.find().then(slots => {
      console.log('\n=== PARKING SLOTS ===');
      console.log(`Total Slots: ${slots.length}`);
      const byStatus = {};
      slots.forEach(slot => {
        byStatus[slot.status] = (byStatus[slot.status] || 0) + 1;
      });
      console.log('By Status:', byStatus);
    });
    
    // View bookings
    Booking.find().then(bookings => {
      console.log('\n=== BOOKINGS ===');
      console.log(`Total Bookings: ${bookings.length}`);
      bookings.forEach(booking => {
        console.log(`- ${booking.mall} - Slot: ${booking.slotId} - Status: ${booking.status} - Payment: ${booking.paymentStatus}`);
      });
    });
    
    setTimeout(() => {
      mongoose.connection.close();
      console.log('\nConnection closed');
    }, 3000);
  })
  .catch(err => {
    console.error('Error:', err);
  });
```

Run it with:
```bash
node view-data.js
```

---

## Method 4: Use Your Backend API

You can also view data through the API endpoints (if authenticated):

### Get User Info:
```bash
# First login to get token
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"phone":"YOUR_PHONE","password":"YOUR_PASSWORD"}'

# Use the token to get user info
curl http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"

# Get bookings
curl http://localhost:5000/api/bookings/my-bookings \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Quick Start (MongoDB Compass)

**Easiest Method:**
1. Download MongoDB Compass: https://www.mongodb.com/try/download/compass
2. Connect to: `mongodb://localhost:27017`
3. Click on `kosoku-park` database
4. Explore the collections!

---

## Database Structure

Your database `kosoku-park` contains:

1. **users** collection:
   - name, phone, email, password (hashed)
   - vehicleDetails
   - role (user/admin)

2. **parkingslots** collection:
   - slotId, mall, city, basement
   - vehicleType, status
   - reservedUntil

3. **bookings** collection:
   - userId, slotId, mall, city, basement
   - vehicleType, vehicleNumber
   - entryTime, exitTime, bookingTime
   - paymentStatus, amount
   - qrCode, status

