const { Product } = require('../models');
const { deleteMultipleImages } = require('../utils/cloudinary');

// @desc    Get all products with pagination, filtering, and search
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      status = 'active',
      search,
      featured,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    // Build filter object
    const filter = {};

    // Only show active products to public, unless admin
    if (!req.user || req.user.role !== 'admin') {
      filter.status = 'active';
    } else if (status && status !== 'all') {
      filter.status = status;
    }

    if (category) filter.category = category;
    if (featured === 'true') filter.featured = true;

    // Text search
    if (search) {
      filter.$text = { $search: search };
    }

    // Build sort object
    const sort = {};
    if (search) {
      // If searching, sort by relevance
      sort.score = { $meta: 'textScore' };
    } else {
      sort[sortBy] = sortOrder === 'asc' ? 1 : -1;
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    let query = Product.find(filter).populate('createdBy', 'name email');

    if (search) {
      query = query.select({ score: { $meta: 'textScore' } });
    }

    const products = await query
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    // Get total count
    const total = await Product.countDocuments(filter);

    // Get categories count for sidebar/filter
    const categories = await Product.aggregate([
      { $match: { status: 'active' } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);

    res.status(200).json({
      status: 'success',
      data: {
        products,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        },
        categories: categories.map(c => ({ name: c._id, count: c.count }))
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product by ID
// @route   GET /api/products/:id
// @access  Public
const getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('createdBy', 'name email');

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }

    // Check if product is active or user is admin
    if (product.status !== 'active' && (!req.user || req.user.role !== 'admin')) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: { product }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get product categories
// @route   GET /api/products/categories
// @access  Public
const getCategories = async (req, res, next) => {
  try {
    const categories = Product.getCategories();
    
    // Get count for each category
    const counts = await Product.aggregate([
      { $match: { status: 'active' } },
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);

    const categoriesWithCount = categories.map(cat => ({
      name: cat,
      count: counts.find(c => c._id === cat)?.count || 0
    }));

    res.status(200).json({
      status: 'success',
      data: { categories: categoriesWithCount }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res, next) => {
  try {
    const { name, description, category, status, price, featured, tags, specifications } = req.body;

    // Handle uploaded images
    let images = [];
    if (req.files && req.files.length > 0) {
      images = req.files.map(file => file.path);
    }

    if (images.length === 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Please upload at least one image'
      });
    }

    // Parse JSON fields if they come as strings
    let parsedTags = tags;
    let parsedSpecs = specifications;
    
    if (typeof tags === 'string') {
      try {
        parsedTags = JSON.parse(tags);
      } catch (e) {
        parsedTags = tags.split(',').map(t => t.trim());
      }
    }

    if (typeof specifications === 'string') {
      try {
        parsedSpecs = JSON.parse(specifications);
      } catch (e) {
        parsedSpecs = {};
      }
    }

    const product = await Product.create({
      name: name.trim(),
      description: description.trim(),
      category,
      images,
      status: status || 'active',
      price: price ? parseFloat(price) : null,
      featured: featured === 'true' || featured === true,
      tags: parsedTags || [],
      specifications: parsedSpecs || {},
      createdBy: req.user._id
    });

    await product.populate('createdBy', 'name email');

    res.status(201).json({
      status: 'success',
      message: 'Product created successfully',
      data: { product }
    });
  } catch (error) {
    // Clean up uploaded images if product creation fails
    if (req.files && req.files.length > 0) {
      await deleteMultipleImages(req.files.map(f => f.path));
    }
    next(error);
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }

    const { name, description, category, status, price, featured, tags, specifications, imagesToRemove } = req.body;

    // Handle new uploaded images
    let newImages = [];
    if (req.files && req.files.length > 0) {
      newImages = req.files.map(file => file.path);
    }

    // Parse JSON fields
    let parsedTags = tags;
    let parsedSpecs = specifications;
    let parsedImagesToRemove = imagesToRemove;

    if (typeof tags === 'string') {
      try {
        parsedTags = JSON.parse(tags);
      } catch (e) {
        parsedTags = tags.split(',').map(t => t.trim());
      }
    }

    if (typeof specifications === 'string') {
      try {
        parsedSpecs = JSON.parse(specifications);
      } catch (e) {
        parsedSpecs = {};
      }
    }

    if (typeof imagesToRemove === 'string') {
      try {
        parsedImagesToRemove = JSON.parse(imagesToRemove);
      } catch (e) {
        parsedImagesToRemove = [];
      }
    }

    // Remove images marked for deletion
    if (parsedImagesToRemove && parsedImagesToRemove.length > 0) {
      await deleteMultipleImages(parsedImagesToRemove);
      product.images = product.images.filter(img => !parsedImagesToRemove.includes(img));
    }

    // Add new images
    if (newImages.length > 0) {
      product.images = [...product.images, ...newImages];
    }

    // Validate minimum images
    if (product.images.length === 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Product must have at least one image'
      });
    }

    // Update fields
    if (name) product.name = name.trim();
    if (description) product.description = description.trim();
    if (category) product.category = category;
    if (status) product.status = status;
    if (price !== undefined) product.price = price ? parseFloat(price) : null;
    if (featured !== undefined) product.featured = featured === 'true' || featured === true;
    if (parsedTags) product.tags = parsedTags;
    if (parsedSpecs) product.specifications = parsedSpecs;

    await product.save();
    await product.populate('createdBy', 'name email');

    res.status(200).json({
      status: 'success',
      message: 'Product updated successfully',
      data: { product }
    });
  } catch (error) {
    // Clean up new uploaded images if update fails
    if (req.files && req.files.length > 0) {
      await deleteMultipleImages(req.files.map(f => f.path));
    }
    next(error);
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }

    // Delete images from Cloudinary
    if (product.images && product.images.length > 0) {
      await deleteMultipleImages(product.images);
    }

    await Product.deleteOne({ _id: req.params.id });

    res.status(200).json({
      status: 'success',
      message: 'Product deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle product status
// @route   PATCH /api/products/:id/toggle-status
// @access  Private/Admin
const toggleStatus = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }

    product.status = product.status === 'active' ? 'inactive' : 'active';
    await product.save();

    res.status(200).json({
      status: 'success',
      message: `Product ${product.status === 'active' ? 'activated' : 'deactivated'} successfully`,
      data: { status: product.status }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get featured products
// @route   GET /api/products/featured
// @access  Public
const getFeaturedProducts = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 6;

    const products = await Product.find({
      featured: true,
      status: 'active'
    })
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate('createdBy', 'name')
      .lean();

    res.status(200).json({
      status: 'success',
      data: { products }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProduct,
  getCategories,
  createProduct,
  updateProduct,
  deleteProduct,
  toggleStatus,
  getFeaturedProducts
};
