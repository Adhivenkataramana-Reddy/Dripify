const User = require('../models/User');

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
exports.getCart = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('cart.product');
    res.status(200).json({ success: true, data: user.cart });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    
    const user = await User.findById(req.user.id);
    
    // Check if item already in cart
    const itemIndex = user.cart.findIndex(p => p.product.toString() === productId);
    
    if (itemIndex > -1) {
      // Product exists in cart, update quantity
      user.cart[itemIndex].quantity += quantity;
    } else {
      // Product does not exist in cart, add new item
      user.cart.push({ product: productId, quantity });
    }
    
    await user.save();
    
    const updatedUser = await User.findById(req.user.id).populate('cart.product');
    res.status(200).json({ success: true, data: updatedUser.cart });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:productId
// @access  Private
exports.removeFromCart = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    user.cart = user.cart.filter(p => p.product.toString() !== req.params.productId);
    
    await user.save();
    
    const updatedUser = await User.findById(req.user.id).populate('cart.product');
    res.status(200).json({ success: true, data: updatedUser.cart });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Clear cart (checkout simulation)
// @route   DELETE /api/cart
// @access  Private
exports.clearCart = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    user.cart = [];
    await user.save();
    res.status(200).json({ success: true, data: [] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
