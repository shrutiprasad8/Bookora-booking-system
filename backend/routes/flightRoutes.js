const express = require('express');
const router = express.Router();

// Mock flight data
const flights = [
  {
    _id: '1',
    airline: 'Air India',
    flightNumber: 'AI101',
    departureCity: 'Delhi',
    arrivalCity: 'Mumbai',
    departureTime: '10:00 AM',
    arrivalTime: '12:00 PM',
    duration: '2h',
    price: 5000
  },
  {
    _id: '2',
    airline: 'IndiGo',
    flightNumber: '6E301',
    departureCity: 'Delhi',
    arrivalCity: 'Mumbai',
    departureTime: '11:30 AM',
    arrivalTime: '1:30 PM',
    duration: '2h',
    price: 4500
  },
  {
    _id: '3',
    airline: 'SpiceJet',
    flightNumber: 'SG721',
    departureCity: 'Delhi',
    arrivalCity: 'Mumbai',
    departureTime: '2:00 PM',
    arrivalTime: '4:00 PM',
    duration: '2h',
    price: 4200
  }
];

// Search flights
router.get('/search', (req, res) => {
  // In a real app, you would filter flights based on search params
  res.json(flights);
});

// Get flight by ID
router.get('/:id', (req, res) => {
  const flight = flights.find(f => f._id === req.params.id);
  
  if (!flight) {
    return res.status(404).json({ message: 'Flight not found' });
  }
  
  res.json(flight);
});

module.exports = router;
