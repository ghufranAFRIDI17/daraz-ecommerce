const User = require('../models/User');
const Product = require('../models/Product');

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id)
      .populate({
        path: 'cart.productId',
        select: 'title image price inStock'
      });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      cart: user.cart,
      totalItems: user.cart.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: user.cart.reduce((sum, item) => sum + (item.productId.price * item.quantity), 0)
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add item to cart
// @route   POST /api/cart/add
// @access  Private
const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
      return res.status(400).json({ message: 'Product ID is required' });
    }

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (!product.inStock) {
      return res.status(400).json({ message: 'Product is out of stock' });
    }

    const user = await User.findById(req.user._id);
    
    // Check if item already exists in cart
    const existingItem = user.cart.find(item => item.productId.toString() === productId);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      user.cart.push({ productId, quantity });
    }

    await user.save();

    // Return updated cart
    const updatedUser = await User.findById(req.user._id)
      .populate({
        path: 'cart.productId',
        select: 'title image price inStock'
      });

    res.json({
      message: 'Item added to cart successfully',
      cart: updatedUser.cart,
      totalItems: updatedUser.cart.reduce((sum, item) => sum + item.quantity, 0)
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/update
// @access  Private
const updateCartItem = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId || quantity < 0) {
      return res.status(400).json({ message: 'Valid product ID and quantity are required' });
    }

    const user = await User.findById(req.user._id);
    const cartItem = user.cart.find(item => item.productId.toString() === productId);

    if (!cartItem) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    if (quantity === 0) {
      user.cart = user.cart.filter(item => item.productId.toString() !== productId);
    } else {
      cartItem.quantity = quantity;
    }

    await user.save();

    // Return updated cart
    const updatedUser = await User.findById(req.user._id)
      .populate({
        path: 'cart.productId',
        select: 'title image price inStock'
      });

    res.json({
      message: 'Cart updated successfully',
      cart: updatedUser.cart,
      totalItems: updatedUser.cart.reduce((sum, item) => sum + item.quantity, 0)
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/remove/:productId
// @access  Private
const removeFromCart = async (req, res, next) => {
  try {
    const { productId } = req.params;

    const user = await User.findById(req.user._id);
    const itemIndex = user.cart.findIndex(item => item.productId.toString() === productId);

    if (itemIndex === -1) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    user.cart.splice(itemIndex, 1);
    await user.save();

    // Return updated cart
    const updatedUser = await User.findById(req.user._id)
      .populate({
        path: 'cart.productId',
        select: 'title image price inStock'
      });

    res.json({
      message: 'Item removed from cart successfully',
      cart: updatedUser.cart,
      totalItems: updatedUser.cart.reduce((sum, item) => sum + item.quantity, 0)
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Clear cart
// @route   DELETE /api/cart/clear
// @access  Private
const clearCart = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    user.cart = [];
    await user.save();

    res.json({
      message: 'Cart cleared successfully',
      cart: [],
      totalItems: 0
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
};