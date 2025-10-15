require('dotenv').config();
const mongoose = require('mongoose');
const Opportunity = require('../src/models/Opportunity');
const Student = require('../src/models/Student');
const Participation = require('../src/models/Participation');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/boost_engagement';

const sampleOpps = [
  { title: 'Campus Tree Planting', description: 'Plant trees around campus', location: 'Main Quad', date: new Date(), hours: 3, capacity: 30, tags: ['environment'] },
  { title: 'Local Food Bank Support', description: 'Sort and pack food donations', location: 'Community Center', date: new Date(), hours: 4, capacity: 20, tags: ['community','service'] }
];

const sampleStudents = [
  { name: 'Alice Johnson', email: 'alice@example.edu', major: 'Biology', year: 'Sophomore' },
  { name: 'Bob Smith', email: 'bob@example.edu', major: 'Engineering', year: 'Senior' }
];

async function seed(){
  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to DB');
  await Participation.deleteMany({});
  await Opportunity.deleteMany({});
  await Student.deleteMany({});

  const opps = await Opportunity.create(sampleOpps);
  const students = await Student.create(sampleStudents);

  // create a participation
  await Participation.create({ student: students[0]._id, opportunity: opps[0]._id, hours: 3, status: 'attended' });

  console.log('Seed done');
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
