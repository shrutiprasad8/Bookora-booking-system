const express = require('express');
const router = express.Router();

// Mock bus data
const buses = [
  {
    _id: '1',
    operator: 'Volvo',
    busNumber: 'VLV101',
    departureCity: 'Delhi',
    arrivalCity: 'Jaipur',
    departureTime: '8:00 PM',
    arrivalTime: '6:00 AM',
    duration: '10h',
    price: 1200,
    type: 'AC Sleeper'
  },
  {
    _id: '2',
    operator: 'Rajasthan Travels',
    busNumber: 'RT205',
    departureCity: 'Delhi',
    arrivalCity: 'Jaipur',
    departureTime: '9:00 PM',
    arrivalTime: '7:00 AM',
    duration: '10h',
    price: 1000,
    type: 'AC Seater'
  },
  {
    _id: '3',
    operator: 'Ashok Travels',
    busNumber: 'AT308',
    departureCity: 'Delhi',
    arrivalCity: 'Jaipur',
    departureTime: '10:00 PM',
    arrivalTime: '8:00 AM',
    duration: '10h',
    price: 900,
    type: 'Non-AC Sleeper'
  }
];

// Search buses
router.get('/search', (req, res) => {
  // In a real app, you would filter buses based on search params
  res.json(buses);
});

// Get bus by ID
router.get('/:id', (req, res) => {
  const bus = buses.find(b => b._id === req.params.id);
  
  if (!bus) {
    return res.status(404).json({ message: 'Bus not found' });
  }
  
  res.json(bus);
});

module.exports = router;
