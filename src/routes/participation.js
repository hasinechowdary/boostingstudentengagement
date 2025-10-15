const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/participationController');

router.post('/signup', ctrl.signUp);
router.post('/:id/attend', ctrl.markAttended);
router.get('/', ctrl.list);

module.exports = router;
