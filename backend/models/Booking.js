const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  bookingType: {
    type: String,
    enum: ['flight', 'room', 'bus'],
    required: true
  },
  bookingReference: {
    type: String,
    required: true,
    unique: true
  },
  // Reference to the booked item (flight, room, or bus)
  itemId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    refPath: 'bookingType'
  },
  passengers: [{
    name: {
      type: String,
      required: true
    },
    age: {
      type: Number,
      required: true
    },
    gender: {
      type: String,
      enum: ['male', 'female', 'other'],
      required: true
    },
    seatNumber: {
      type: String
    }
  }],
  // For room bookings
  checkInDate: {
    type: Date
  },
  checkOutDate: {
    type: Date
  },
  // For flight and bus bookings
  journeyDate: {
    type: Date
  },
  totalAmount: {
    type: Number,
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'refunded'],
    default: 'pending'
  },
  bookingStatus: {
    type: String,
    enum: ['confirmed', 'cancelled', 'completed'],
    default: 'confirmed'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Generate a unique booking reference
BookingSchema.pre('save', async function(next) {
  if (this.isNew) {
    const date = new Date();
    const prefix = this.bookingType.charAt(0).toUpperCase(); // F for flight, R for room, B for bus
    const randomNum = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    const timestamp = date.getTime().toString().slice(-6);
    this.bookingReference = `${prefix}${timestamp}${randomNum}`;
  }
  next();
});

module.exports = mongoose.model('Booking', BookingSchema);
