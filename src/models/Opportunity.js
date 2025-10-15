const mongoose = require('mongoose');
const { Schema } = mongoose;

const OpportunitySchema = new Schema({
  title: { type: String, required: true },
  description: String,
  location: String,
  date: Date,
  hours: Number,
  capacity: Number,
  tags: [String],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Opportunity', OpportunitySchema);
