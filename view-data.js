const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb://localhost:27017/kosoku-park';

async function viewData() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Get collections
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    
    console.log('📊 Database Collections:');
    collections.forEach(col => {
      console.log(`   - ${col.name}`);
    });
    console.log('');

    // Define schemas (flexible)
    const userSchema = new mongoose.Schema({}, { strict: false });
    const slotSchema = new mongoose.Schema({}, { strict: false });
    const bookingSchema = new mongoose.Schema({}, { strict: false });
    
    const User = mongoose.model('User', userSchema, 'users');
    const ParkingSlot = mongoose.model('ParkingSlot', slotSchema, 'parkingslots');
    const Booking = mongoose.model('Booking', bookingSchema, 'bookings');
    
    // View Users
    const users = await User.find().lean();
    console.log('👥 USERS:');
    console.log(`   Total: ${users.length}`);
    if (users.length > 0) {
      users.forEach((user, i) => {
        console.log(`   ${i + 1}. ${user.name} - ${user.phone} (Role: ${user.role || 'user'})`);
      });
    }
    console.log('');

    // View Parking Slots
    const slots = await ParkingSlot.find().lean();
    console.log('🅿️  PARKING SLOTS:');
    console.log(`   Total: ${slots.length}`);
    if (slots.length > 0) {
      const byStatus = {};
      const byVehicleType = {};
      slots.forEach(slot => {
        byStatus[slot.status] = (byStatus[slot.status] || 0) + 1;
        byVehicleType[slot.vehicleType] = (byVehicleType[slot.vehicleType] || 0) + 1;
      });
      console.log('   By Status:', byStatus);
      console.log('   By Vehicle Type:', byVehicleType);
    }
    console.log('');

    // View Bookings
    const bookings = await Booking.find().lean().sort({ createdAt: -1 }).limit(10);
    console.log('🎫 RECENT BOOKINGS (Latest 10):');
    console.log(`   Total Bookings: ${await Booking.countDocuments()}`);
    if (bookings.length > 0) {
      bookings.forEach((booking, i) => {
        console.log(`   ${i + 1}. ${booking.mall} - Slot: ${booking.slotId} (${booking.basement})`);
        console.log(`      Status: ${booking.status} | Payment: ${booking.paymentStatus} | Amount: ₹${booking.amount || 0}`);
      });
    }
    
    await mongoose.connection.close();
    console.log('\n✅ Done! Connection closed.');
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

viewData();

