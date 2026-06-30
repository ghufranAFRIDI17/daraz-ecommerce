const Product = require('../models/Product');
const Category = require('../models/Category');
const Advertisement = require('../models/Advertisement');
const { enhanceImageArray, enhanceImageData } = require('../utils/imageUtils');

// @desc    Get all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
  try {
    const { category, search, page = 1, limit = 12 } = req.query;
    const query = {};

    if (category) {
      query.category = category;
    }

    if (search) {
      // Priority search: products starting with the search term get higher priority
      const startsWithRegex = new RegExp(`^${search}`, 'i');
      const containsRegex = new RegExp(search, 'i');
      
      query.$or = [
        // First priority: title starts with search term
        { title: startsWithRegex },
        // Second priority: description starts with search term  
        { description: startsWithRegex },
        // Third priority: title contains search term
        { title: containsRegex },
        // Fourth priority: description contains search term
        { description: containsRegex }
      ];
    }

    const products = await Product.find(query)
      .populate('category', 'name image placeholder')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Product.countDocuments(query);

    // Enhance products with image fallback data
    const enhancedProducts = enhanceImageArray(products.map(product => product.toObject()));

    res.json({
      success: true,
      products: enhancedProducts,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalProducts: total,
      hasNextPage: page < Math.ceil(total / limit),
      hasPrevPage: page > 1
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Search products with suggestions (optimized for real-time search)
// @route   GET /api/products/search-suggestions
// @access  Public
const searchSuggestions = async (req, res, next) => {
  try {
    const { q, limit = 10 } = req.query;
    
    if (!q || q.length < 1) {
      return res.json({
        success: true,
        suggestions: []
      });
    }

    // Create regex for "starts with" search (case insensitive)
    const startsWithRegex = new RegExp(`^${q}`, 'i');
    const containsRegex = new RegExp(q, 'i');

    // Get products that start with the search term (highest priority)
    const startsWithProducts = await Product.find({
      title: startsWithRegex
    })
    .select('title image price')
    .limit(limit)
    .lean();

    // If we need more results, get products that contain the search term
    let allResults = [...startsWithProducts];
    const remainingLimit = limit - startsWithProducts.length;
    
    if (remainingLimit > 0) {
      const containsProducts = await Product.find({
        title: containsRegex,
        _id: { $nin: startsWithProducts.map(p => p._id) } // Exclude already found products
      })
      .select('title image price')
      .limit(remainingLimit)
      .lean();
      
      allResults = [...allResults, ...containsProducts];
    }

    // Enhance products with image fallback data
    const enhancedResults = enhanceImageArray(allResults);

    res.json({
      success: true,
      suggestions: enhancedResults,
      query: q
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
const getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).populate('category', 'name image placeholder');
    
    if (!product) {
      return res.status(404).json({ 
        success: false,
        message: 'Product not found' 
      });
    }

    // Enhance product with image fallback data
    const enhancedProduct = enhanceImageData(product.toObject());

    res.json({
      success: true,
      product: enhancedProduct
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create product
// @route   POST /api/products
// @access  Private (Admin)
const createProduct = async (req, res, next) => {
  try {
    const { title, image, price, category, rating, description, stockQuantity } = req.body;

    const product = await Product.create({
      title,
      image,
      price,
      category,
      rating,
      description,
      stockQuantity
    });

    const populatedProduct = await Product.findById(product._id).populate('category', 'name image');

    res.status(201).json({
      message: 'Product created successfully',
      product: populatedProduct
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private (Admin)
const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('category', 'name image');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private (Admin)
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all categories
// @route   GET /api/products/categories
// @access  Public
const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all advertisements
// @route   GET /api/products/advertisements
// @access  Public
const getAdvertisements = async (req, res, next) => {
  try {
    const advertisements = await Advertisement.find({ isActive: true });
    res.json(advertisements);
  } catch (error) {
    next(error);
  }
};

// @desc    Get random products for home page
// @route   GET /api/products/random
// @access  Public
const getRandomProducts = async (req, res, next) => {
  try {
    const { limit = 8 } = req.query;
    const products = await Product.aggregate([
      { $sample: { size: parseInt(limit) } }
    ]);

    await Product.populate(products, { path: 'category', select: 'name image' });

    res.json(products);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  getCategories,
  getAdvertisements,
  getRandomProducts,
  searchSuggestions
};