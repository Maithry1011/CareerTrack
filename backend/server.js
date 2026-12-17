const express = require('express')
const mongoose = require('mongoose')
const applicationRoutes = require('./routes/applicationRoutes')
const cors = require('cors')
require('dotenv').config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use('/api/applications', applicationRoutes)

// Test route
app.get('/', (req, res) => {
  res.send('CareerTrack Backend is Running!')
})

// Start server
const PORT = process.env.PORT || 5000

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully!')

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  })
  .catch((error) => {
    console.error('MongoDB Connection Failed:', error.message)
  })