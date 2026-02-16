const express = require('express');
const router = express.Router();

// Mock room data
const rooms = [
  {
    _id: '1',
    hotel: 'Taj Hotel',
    roomType: 'Deluxe',
    price: 8000,
    location: 'Mumbai',
    available: true,
    amenities: ['WiFi', 'AC', 'TV', 'Room Service']
  },
  {
    _id: '2',
    hotel: 'Oberoi',
    roomType: 'Suite',
    price: 12000,
    location: 'Mumbai',
    available: true,
    amenities: ['WiFi', 'AC', 'TV', 'Room Service', 'Swimming Pool']
  },
  {
    _id: '3',
    hotel: 'Leela Palace',
    roomType: 'Premium',
    price: 10000,
    location: 'Mumbai',
    available: true,
    amenities: ['WiFi', 'AC', 'TV', 'Room Service', 'Gym']
  }
];

// Search rooms
router.get('/search', (req, res) => {
  // In a real app, you would filter rooms based on search params
  res.json(rooms);
});

// Get room by ID
router.get('/:id', (req, res) => {
  const room = rooms.find(r => r._id === req.params.id);
  
  if (!room) {
    return res.status(404).json({ message: 'Room not found' });
  }
  
  res.json(room);
});

module.exports = router;
