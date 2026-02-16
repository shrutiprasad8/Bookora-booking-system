const Room = require('../models/Room');

// @desc    Get all rooms
// @route   GET /api/rooms
// @access  Public
exports.getRooms = async (req, res) => {
  try {
    const { location, checkIn, checkOut, guests, roomType, minPrice, maxPrice } = req.query;
    
    // Build query
    let query = {};
    
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }
    
    if (roomType) {
      query.roomType = roomType;
    }
    
    if (minPrice && maxPrice) {
      query.pricePerNight = { $gte: minPrice, $lte: maxPrice };
    } else if (minPrice) {
      query.pricePerNight = { $gte: minPrice };
    } else if (maxPrice) {
      query.pricePerNight = { $lte: maxPrice };
    }
    
    // Only show rooms with available capacity
    if (guests) {
      query.maxOccupancy = { $gte: parseInt(guests) };
    }
    
    // Only show rooms with availability
    query.availableRooms = { $gt: 0 };
    
    // Find rooms based on query
    const rooms = await Room.find(query);
    
    res.json(rooms);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get room by ID
// @route   GET /api/rooms/:id
// @access  Public
exports.getRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    
    if (room) {
      res.json(room);
    } else {
      res.status(404).json({ message: 'Room not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a room
// @route   POST /api/rooms
// @access  Private/Admin
exports.createRoom = async (req, res) => {
  try {
    const {
      hotelName,
      roomType,
      pricePerNight,
      location,
      address,
      amenities,
      images,
      availableRooms,
      maxOccupancy,
      description,
      rating
    } = req.body;
    
    const room = new Room({
      hotelName,
      roomType,
      pricePerNight,
      location,
      address,
      amenities,
      images,
      availableRooms,
      maxOccupancy,
      description,
      rating
    });
    
    const createdRoom = await room.save();
    
    res.status(201).json(createdRoom);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update a room
// @route   PUT /api/rooms/:id
// @access  Private/Admin
exports.updateRoom = async (req, res) => {
  try {
    const {
      hotelName,
      roomType,
      pricePerNight,
      location,
      address,
      amenities,
      images,
      availableRooms,
      maxOccupancy,
      description,
      rating
    } = req.body;
    
    const room = await Room.findById(req.params.id);
    
    if (room) {
      room.hotelName = hotelName || room.hotelName;
      room.roomType = roomType || room.roomType;
      room.pricePerNight = pricePerNight || room.pricePerNight;
      room.location = location || room.location;
      room.address = address || room.address;
      room.amenities = amenities || room.amenities;
      room.images = images || room.images;
      room.availableRooms = availableRooms !== undefined ? availableRooms : room.availableRooms;
      room.maxOccupancy = maxOccupancy || room.maxOccupancy;
      room.description = description || room.description;
      room.rating = rating !== undefined ? rating : room.rating;
      
      const updatedRoom = await room.save();
      
      res.json(updatedRoom);
    } else {
      res.status(404).json({ message: 'Room not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Delete a room
// @route   DELETE /api/rooms/:id
// @access  Private/Admin
exports.deleteRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    
    if (room) {
      await room.remove();
      res.json({ message: 'Room removed' });
    } else {
      res.status(404).json({ message: 'Room not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};
