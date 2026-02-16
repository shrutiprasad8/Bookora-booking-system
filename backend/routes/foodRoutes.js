const express = require('express');
const router = express.Router();

// Mock food data
const food = [
  {
    _id: '1',
    restaurant: 'Taj Restaurant',
    cuisine: 'Indian',
    location: 'Mumbai',
    deliveryTime: '30 mins',
    rating: 4.5,
    priceRange: '₹₹₹'
  },
  {
    _id: '2',
    restaurant: 'China Town',
    cuisine: 'Chinese',
    location: 'Mumbai',
    deliveryTime: '45 mins',
    rating: 4.2,
    priceRange: '₹₹'
  },
  {
    _id: '3',
    restaurant: 'Pizza Hub',
    cuisine: 'Italian',
    location: 'Mumbai',
    deliveryTime: '40 mins',
    rating: 4.0,
    priceRange: '₹₹'
  }
];

// Search food
router.get('/search', (req, res) => {
  // In a real app, you would filter food based on search params
  res.json(food);
});

// Get food by ID
router.get('/:id', (req, res) => {
  const item = food.find(f => f._id === req.params.id);
  
  if (!item) {
    return res.status(404).json({ message: 'Food item not found' });
  }
  
  res.json(item);
});

module.exports = router;
