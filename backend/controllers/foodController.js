const FoodOrder = require('../models/FoodOrder');

// @desc    Create a food order
// @route   POST /api/food/order
// @access  Private
exports.createFoodOrder = async (req, res) => {
  try {
    const { items, totalAmount, deliveryAddress, specialInstructions } = req.body;
    
    // Create new food order
    const foodOrder = new FoodOrder({
      user: req.user._id,
      items,
      totalAmount,
      deliveryAddress,
      specialInstructions
    });
    
    const createdOrder = await foodOrder.save();
    
    res.status(201).json(createdOrder);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get user food orders
// @route   GET /api/food/myorders
// @access  Private
exports.getUserFoodOrders = async (req, res) => {
  try {
    const orders = await FoodOrder.find({ user: req.user._id }).sort({ orderDate: -1 });
    
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get food order by ID
// @route   GET /api/food/order/:id
// @access  Private
exports.getFoodOrderById = async (req, res) => {
  try {
    const order = await FoodOrder.findById(req.params.id).populate('user', 'name email');
    
    // Check if order exists and belongs to user or user is admin
    if (order && (order.user._id.toString() === req.user._id.toString() || req.user.role === 'admin')) {
      res.json(order);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update food order status
// @route   PUT /api/food/order/:id/status
// @access  Private/Admin
exports.updateFoodOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    const order = await FoodOrder.findById(req.params.id);
    
    if (order) {
      order.status = status || order.status;
      
      const updatedOrder = await order.save();
      
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update food order payment status
// @route   PUT /api/food/order/:id/payment
// @access  Private
exports.updateFoodOrderPayment = async (req, res) => {
  try {
    const { paymentStatus } = req.body;
    
    const order = await FoodOrder.findById(req.params.id);
    
    if (order) {
      order.paymentStatus = paymentStatus || order.paymentStatus;
      
      const updatedOrder = await order.save();
      
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Cancel food order
// @route   PUT /api/food/order/:id/cancel
// @access  Private
exports.cancelFoodOrder = async (req, res) => {
  try {
    const order = await FoodOrder.findById(req.params.id);
    
    // Check if order exists and belongs to user
    if (order && order.user.toString() === req.user._id.toString()) {
      // Check if order can be cancelled (only if it's pending or confirmed)
      if (order.status === 'pending' || order.status === 'confirmed') {
        order.status = 'cancelled';
        
        const updatedOrder = await order.save();
        
        res.json(updatedOrder);
      } else {
        res.status(400).json({ message: 'Order cannot be cancelled at this stage' });
      }
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};
