
const mongoose = require('mongoose')

const applicationSchema = new mongoose.Schema({
  company: {
    type: String,
    required: true
  },
  role: {
    type: String,
    required: true
  },
  location: {
    type: String
  },
  jobType: {
    type: String
  },
  date: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['Applied', 'Under Review', 'Interview', 'Selected', 'Rejected'],
    default: 'Applied'
  }
}, {
  timestamps: true
})

module.exports = mongoose.model('Application', applicationSchema)
