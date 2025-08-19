const express = require('express');
const router = express.Router();
const { addEmployee, getEmployee, getLeaveBalance } = require('../controllers/employeeController');

router.post('/add', addEmployee);
router.get('/:id', getEmployee);
router.get('/:id/leave-balance',getLeaveBalance);

module.exports = router;
