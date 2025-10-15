const Opportunity = require('../models/Opportunity');

exports.create = async (req, res) => {
  try {
    const opp = await Opportunity.create(req.body);
    res.status(201).json(opp);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.list = async (req, res) => {
  const list = await Opportunity.find().sort({ date: 1 });
  res.json(list);
};

exports.get = async (req, res) => {
  const opp = await Opportunity.findById(req.params.id);
  if (!opp) return res.status(404).json({ error: 'Not found' });
  res.json(opp);
};

exports.update = async (req, res) => {
  const opp = await Opportunity.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(opp);
};

exports.remove = async (req, res) => {
  await Opportunity.findByIdAndDelete(req.params.id);
  res.json({ success: true });
};
