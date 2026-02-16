const Bus = require('../models/Bus');

// @desc    Get all buses
// @route   GET /api/buses
// @access  Public
exports.getBuses = async (req, res) => {
  try {
    const { departureCity, arrivalCity, departureDate, busType } = req.query;
    
    // Build query
    let query = {};
    
    if (departureCity) {
      query.departureCity = { $regex: departureCity, $options: 'i' };
    }
    
    if (arrivalCity) {
      query.arrivalCity = { $regex: arrivalCity, $options: 'i' };
    }
    
    if (departureDate) {
      // Convert to Date object and set time to beginning of day
      const startDate = new Date(departureDate);
      startDate.setHours(0, 0, 0, 0);
      
      // Set time to end of day
      const endDate = new Date(departureDate);
      endDate.setHours(23, 59, 59, 999);
      
      query.departureTime = { $gte: startDate, $lte: endDate };
    }
    
    if (busType) {
      query.busType = busType;
    }
    
    // Only show buses with available seats
    query.seatsAvailable = { $gt: 0 };
    
    // Find buses based on query
    const buses = await Bus.find(query);
    
    res.json(buses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get bus by ID
// @route   GET /api/buses/:id
// @access  Public
exports.getBusById = async (req, res) => {
  try {
    const bus = await Bus.findById(req.params.id);
    
    if (bus) {
      res.json(bus);
    } else {
      res.status(404).json({ message: 'Bus not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a bus
// @route   POST /api/buses
// @access  Private/Admin
exports.createBus = async (req, res) => {
  try {
    const {
      busNumber,
      busOperator,
      departureCity,
      arrivalCity,
      departureTime,
      arrivalTime,
      price,
      seatsAvailable,
      busType,
      amenities
    } = req.body;
    
    const bus = new Bus({
      busNumber,
      busOperator,
      departureCity,
      arrivalCity,
      departureTime,
      arrivalTime,
      price,
      seatsAvailable,
      busType,
      amenities
    });
    
    const createdBus = await bus.save();
    
    res.status(201).json(createdBus);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update a bus
// @route   PUT /api/buses/:id
// @access  Private/Admin
exports.updateBus = async (req, res) => {
  try {
    const {
      busNumber,
      busOperator,
      departureCity,
      arrivalCity,
      departureTime,
      arrivalTime,
      price,
      seatsAvailable,
      busType,
      amenities
    } = req.body;
    
    const bus = await Bus.findById(req.params.id);
    
    if (bus) {
      bus.busNumber = busNumber || bus.busNumber;
      bus.busOperator = busOperator || bus.busOperator;
      bus.departureCity = departureCity || bus.departureCity;
      bus.arrivalCity = arrivalCity || bus.arrivalCity;
      bus.departureTime = departureTime || bus.departureTime;
      bus.arrivalTime = arrivalTime || bus.arrivalTime;
      bus.price = price || bus.price;
      bus.seatsAvailable = seatsAvailable !== undefined ? seatsAvailable : bus.seatsAvailable;
      bus.busType = busType || bus.busType;
      bus.amenities = amenities || bus.amenities;
      
      const updatedBus = await bus.save();
      
      res.json(updatedBus);
    } else {
      res.status(404).json({ message: 'Bus not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Delete a bus
// @route   DELETE /api/buses/:id
// @access  Private/Admin
exports.deleteBus = async (req, res) => {
  try {
    const bus = await Bus.findById(req.params.id);
    
    if (bus) {
      await bus.remove();
      res.json({ message: 'Bus removed' });
    } else {
      res.status(404).json({ message: 'Bus not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};
