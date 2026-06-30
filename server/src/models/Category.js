const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  image: {
    type: String,
    required: true
  },  placeholder: {
    type: String,
    default: function() {
      return `https://via.placeholder.com/300x200/6B7280/FFFFFF?text=${encodeURIComponent(this.name || 'Category')}`;
    }
  },  icon: {
    type: String,
    required: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Category', categorySchema);