const express = require('express');
const router = express.Router();

// Mock bookings data
let bookings = [
  {
    _id: '1',
    userId: '1',
    type: 'flight',
    itemId: '1',
    status: 'confirmed',
    paymentStatus: 'paid',
    amount: 5000,
    createdAt: new Date().toISOString()
  },
  {
    _id: '2',
    userId: '1',
    type: 'room',
    itemId: '2',
    status: 'confirmed',
    paymentStatus: 'paid',
    amount: 12000,
    createdAt: new Date().toISOString()
  }
];

// Get user bookings
router.get('/user', (req, res) => {
  // In a real app, you would get the user ID from the JWT token
  const userId = '1';
  
  const userBookings = bookings.filter(booking => booking.userId === userId);
  
  res.json(userBookings);
});

// Get booking by ID
router.get('/:id', (req, res) => {
  const booking = bookings.find(b => b._id === req.params.id);
  
  if (!booking) {
    return res.status(404).json({ message: 'Booking not found' });
  }
  
  res.json(booking);
});

// Create flight booking
router.post('/flights', (req, res) => {
  const { flightId, passengers, totalAmount } = req.body;
  
  if (!flightId || !passengers || !totalAmount) {
    return res.status(400).json({ message: 'Missing required fields' });
  }
  
  // Create new booking
  const newBooking = {
    _id: (bookings.length + 1).toString(),
    userId: '1', // In a real app, you would get this from the JWT token
    type: 'flight',
    itemId: flightId,
    passengers,
    status: 'confirmed',
    paymentStatus: 'paid',
    amount: totalAmount,
    createdAt: new Date().toISOString()
  };
  
  // Add to bookings array (in a real app, you would save to database)
  bookings.push(newBooking);
  
  res.status(201).json(newBooking);
});

// Create room booking
router.post('/rooms', (req, res) => {
  const { roomId, checkIn, checkOut, guests, totalAmount } = req.body;
  
  if (!roomId || !checkIn || !checkOut || !guests || !totalAmount) {
    return res.status(400).json({ message: 'Missing required fields' });
  }
  
  // Create new booking
  const newBooking = {
    _id: (bookings.length + 1).toString(),
    userId: '1', // In a real app, you would get this from the JWT token
    type: 'room',
    itemId: roomId,
    checkIn,
    checkOut,
    guests,
    status: 'confirmed',
    paymentStatus: 'paid',
    amount: totalAmount,
    createdAt: new Date().toISOString()
  };
  
  // Add to bookings array (in a real app, you would save to database)
  bookings.push(newBooking);
  
  res.status(201).json(newBooking);
});

// Create bus booking
router.post('/buses', (req, res) => {
  const { busId, travelDate, passengers, totalAmount } = req.body;
  
  if (!busId || !travelDate || !passengers || !totalAmount) {
    return res.status(400).json({ message: 'Missing required fields' });
  }
  
  // Create new booking
  const newBooking = {
    _id: (bookings.length + 1).toString(),
    userId: '1', // In a real app, you would get this from the JWT token
    type: 'bus',
    itemId: busId,
    travelDate,
    passengers,
    status: 'confirmed',
    paymentStatus: 'paid',
    amount: totalAmount,
    createdAt: new Date().toISOString()
  };
  
  // Add to bookings array (in a real app, you would save to database)
  bookings.push(newBooking);
  
  res.status(201).json(newBooking);
});

// Create food order
router.post('/food', (req, res) => {
  const { foodId, items, deliveryAddress, totalAmount } = req.body;
  
  if (!foodId || !items || !deliveryAddress || !totalAmount) {
    return res.status(400).json({ message: 'Missing required fields' });
  }
  
  // Create new booking
  const newBooking = {
    _id: (bookings.length + 1).toString(),
    userId: '1', // In a real app, you would get this from the JWT token
    type: 'food',
    itemId: foodId,
    items,
    deliveryAddress,
    status: 'confirmed',
    paymentStatus: 'paid',
    amount: totalAmount,
    createdAt: new Date().toISOString()
  };
  
  // Add to bookings array (in a real app, you would save to database)
  bookings.push(newBooking);
  
  res.status(201).json(newBooking);
});

// Cancel booking
router.delete('/:id', (req, res) => {
  const bookingIndex = bookings.findIndex(b => b._id === req.params.id);
  
  if (bookingIndex === -1) {
    return res.status(404).json({ message: 'Booking not found' });
  }
  
  // Update booking status (in a real app, you would update in database)
  bookings[bookingIndex].status = 'cancelled';
  
  res.json(bookings[bookingIndex]);
});

module.exports = router;
