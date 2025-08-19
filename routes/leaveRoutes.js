const express = require('express');
const router = express.Router();

const { applyLeave, getLeavesByEmployee, updateLeaveStatus } = require('../controllers/leaveController');
// const {authorizeHr} = require('../middleware/Authorization');


router.post('/',applyLeave);
router.get('/',getLeavesByEmployee);
router.patch('/:leaveId/status',updateLeaveStatus);//add the middleware

module.exports = router;
