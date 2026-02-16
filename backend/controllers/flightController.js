const Flight = require('../models/Flight');

// @desc    Get all flights
// @route   GET /api/flights
// @access  Public
exports.getFlights = async (req, res) => {
  try {
    const { departureCity, arrivalCity, departureDate, returnDate, passengers, class: flightClass } = req.query;
    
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
    
    if (flightClass) {
      query.class = flightClass;
    }
    
    // Find flights based on query
    const flights = await Flight.find(query);
    
    res.json(flights);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get flight by ID
// @route   GET /api/flights/:id
// @access  Public
exports.getFlightById = async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id);
    
    if (flight) {
      res.json(flight);
    } else {
      res.status(404).json({ message: 'Flight not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a flight
// @route   POST /api/flights
// @access  Private/Admin
exports.createFlight = async (req, res) => {
  try {
    const {
      flightNumber,
      airline,
      departureCity,
      arrivalCity,
      departureTime,
      arrivalTime,
      price,
      seatsAvailable,
      class: flightClass,
      amenities
    } = req.body;
    
    const flight = new Flight({
      flightNumber,
      airline,
      departureCity,
      arrivalCity,
      departureTime,
      arrivalTime,
      price,
      seatsAvailable,
      class: flightClass,
      amenities
    });
    
    const createdFlight = await flight.save();
    
    res.status(201).json(createdFlight);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update a flight
// @route   PUT /api/flights/:id
// @access  Private/Admin
exports.updateFlight = async (req, res) => {
  try {
    const {
      flightNumber,
      airline,
      departureCity,
      arrivalCity,
      departureTime,
      arrivalTime,
      price,
      seatsAvailable,
      class: flightClass,
      amenities
    } = req.body;
    
    const flight = await Flight.findById(req.params.id);
    
    if (flight) {
      flight.flightNumber = flightNumber || flight.flightNumber;
      flight.airline = airline || flight.airline;
      flight.departureCity = departureCity || flight.departureCity;
      flight.arrivalCity = arrivalCity || flight.arrivalCity;
      flight.departureTime = departureTime || flight.departureTime;
      flight.arrivalTime = arrivalTime || flight.arrivalTime;
      flight.price = price || flight.price;
      flight.seatsAvailable = seatsAvailable || flight.seatsAvailable;
      flight.class = flightClass || flight.class;
      flight.amenities = amenities || flight.amenities;
      
      const updatedFlight = await flight.save();
      
      res.json(updatedFlight);
    } else {
      res.status(404).json({ message: 'Flight not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Delete a flight
// @route   DELETE /api/flights/:id
// @access  Private/Admin
exports.deleteFlight = async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id);
    
    if (flight) {
      await flight.remove();
      res.json({ message: 'Flight removed' });
    } else {
      res.status(404).json({ message: 'Flight not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};
