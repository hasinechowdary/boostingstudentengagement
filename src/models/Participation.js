const mongoose = require('mongoose');
const { Schema } = mongoose;

const ParticipationSchema = new Schema({
  student: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
  opportunity: { type: Schema.Types.ObjectId, ref: 'Opportunity', required: true },
  hours: { type: Number, default: 0 },
  status: { type: String, enum: ['signed-up','attended','cancelled'], default: 'signed-up' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Participation', ParticipationSchema);
