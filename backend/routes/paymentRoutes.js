const express = require('express');
const router = express.Router();

// Mock payment intent creation
router.post('/create-payment-intent', (req, res) => {
  // In a real app, you would use Stripe API to create a payment intent
  const { amount, currency = 'inr' } = req.body;
  
  if (!amount) {
    return res.status(400).json({ message: 'Amount is required' });
  }
  
  // Mock payment intent response
  res.json({
    clientSecret: 'mock_client_secret_' + Date.now(),
    amount,
    currency
  });
});

// Mock payment confirmation
router.post('/:id/confirm', (req, res) => {
  const { id } = req.params;
  const { paymentMethod } = req.body;
  
  if (!paymentMethod) {
    return res.status(400).json({ message: 'Payment method is required' });
  }
  
  // Mock payment confirmation response
  res.json({
    id,
    status: 'succeeded',
    amount: req.body.amount || 1000,
    currency: req.body.currency || 'inr',
    paymentMethod
  });
});

module.exports = router;
