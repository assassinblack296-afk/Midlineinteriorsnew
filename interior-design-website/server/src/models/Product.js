const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a product name'],
    trim: true,
    maxlength: [100, 'Product name cannot be more than 100 characters'],
    index: true
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
    trim: true,
    minlength: [10, 'Description must be at least 10 characters'],
    maxlength: [2000, 'Description cannot be more than 2000 characters']
  },
  category: {
    type: String,
    required: [true, 'Please provide a category'],
    enum: {
      values: ['Kitchen', 'Wardrobe', 'Living Room', 'Bedroom', 'Dining Room', 'Bathroom', 'Office', 'Other'],
      message: '{VALUE} is not a valid category'
    },
    index: true
  },
  images: {
    type: [String],
    required: [true, 'Please provide at least one image'],
    validate: {
      validator: function(v) {
        return v.length > 0 && v.length <= 10;
      },
      message: 'Product must have between 1 and 10 images'
    }
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'draft'],
    default: 'active',
    index: true
  },
  price: {
    type: Number,
    default: null,
    min: [0, 'Price cannot be negative']
  },
  featured: {
    type: Boolean,
    default: false
  },
  tags: {
    type: [String],
    default: [],
    validate: {
      validator: function(v) {
        return v.length <= 10;
      },
      message: 'Cannot have more than 10 tags'
    }
  },
  specifications: {
    type: Map,
    of: String,
    default: new Map()
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Compound indexes for efficient querying
productSchema.index({ category: 1, status: 1 });
productSchema.index({ status: 1, createdAt: -1 });
productSchema.index({ featured: 1, status: 1 });
productSchema.index({ name: 'text', description: 'text', tags: 'text' });

// Virtual for main image
productSchema.virtual('mainImage').get(function() {
  return this.images && this.images.length > 0 ? this.images[0] : null;
});

// Virtual for image count
productSchema.virtual('imageCount').get(function() {
  return this.images ? this.images.length : 0;
});

// Pre-save middleware to ensure data consistency
productSchema.pre('save', function(next) {
  // Trim tags
  if (this.tags && this.tags.length > 0) {
    this.tags = this.tags.map(tag => tag.trim().toLowerCase());
  }
  next();
});

// Static method to get categories
productSchema.statics.getCategories = function() {
  return ['Kitchen', 'Wardrobe', 'Living Room', 'Bedroom', 'Dining Room', 'Bathroom', 'Office', 'Other'];
};

// Instance method to toggle status
productSchema.methods.toggleStatus = async function() {
  this.status = this.status === 'active' ? 'inactive' : 'active';
  return await this.save();
};

module.exports = mongoose.model('Product', productSchema);
