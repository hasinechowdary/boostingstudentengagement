const Participation = require('../models/Participation');
const Student = require('../models/Student');
const Opportunity = require('../models/Opportunity');

exports.signUp = async (req, res) => {
  try {
    const { studentId, opportunityId, hours } = req.body;
    const participation = await Participation.create({
      student: studentId,
      opportunity: opportunityId,
      hours: hours || 0,
      status: 'signed-up'
    });
    // Update student's total hours optimistically (will update when attended)
    res.status(201).json(participation);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.markAttended = async (req, res) => {
  try {
    const p = await Participation.findById(req.params.id).populate('student');
    if (!p) return res.status(404).json({ error: 'Not found' });
    if (p.status === 'attended') return res.json(p);

    p.status = 'attended';
    await p.save();

    // add hours to student
    const student = await Student.findById(p.student._id);
    student.totalHours = (student.totalHours || 0) + (p.hours || 0);
    await student.save();

    res.json(p);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.list = async (req, res) => {
  const list = await Participation.find().populate('student opportunity').sort({ createdAt: -1 });
  res.json(list);
};
