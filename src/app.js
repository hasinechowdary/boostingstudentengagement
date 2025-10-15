const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const cors = require('cors');
require('dotenv').config();

const opportunityRoutes = require('./routes/opportunities');
const studentRoutes = require('./routes/students');
const participationRoutes = require('./routes/participation');

const app = express();

app.use(morgan('dev'));
app.use(cors());
app.use(express.json());

app.use('/api/opportunities', opportunityRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/participation', participationRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Boost Student Engagement API - running' });
});

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/boost_engagement';

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
  })
  .catch(err => {
    console.error('Failed connecting to MongoDB', err);
  });
