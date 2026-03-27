const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  problem: {
    type: String,
  },
  solution: {
    type: String,
  },
  description: {
    type: String,
  },
  imageUrl: {
    type: String,
    required: true,
  },
  technologies: [{
    type: String,
  }],
  liveLink: {
    type: String,
  },
  repoLink: {
    type: String,
  },
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
