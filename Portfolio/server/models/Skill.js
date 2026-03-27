const mongoose = require('mongoose');

const skillschema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ['Frontend', 'Backend', 'Database', 'Tools', 'Other'],
    required: true,
  },
  icon: {
    type: String,
  }
}, { timestamps: true });

module.exports = mongoose.model('Skill', skillschema);
