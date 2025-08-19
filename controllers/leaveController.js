const Employee = require("../models/Employee");
const Leave = require("../models/Leave");

exports.applyLeave = async (req, res) => {
    try {
        const { employeeId, startDate, endDate, reason } = req.body;
        if (!employeeId || !startDate || !endDate) {
            return res.status(400).json({ message: 'employeeId, startDate and endDate are required.' });
        }

        const sDate = new Date(startDate);
        const eDate = new Date(endDate);

        if (isNaN(sDate) || isNaN(eDate) || sDate > eDate) {
            return res.status(400).json({ message: 'Invalid date range.' });
        }

        const employee = await Employee.findById(employeeId);
        if (!employee) {
            return res.status(404).json({ message: 'Employee not found.' });
        }

        if (sDate < employee.joiningDate) {
            return res.status(400).json({ message: 'Leave cannot start before joining date.' });
        }

        const overlappingLeaves = await Leave.find({
            employeeId,
            status: { $in: ['pending', 'approved'] },
            $or: [
                { startDate: { $lte: eDate, $gte: sDate } },
                { endDate: { $lte: eDate, $gte: sDate } },
                { startDate: { $lte: sDate }, endDate: { $gte: eDate } }
            ]
        });

        if (overlappingLeaves.length > 0) {
            return res.status(400).json({ message: 'Overlapping leave request exists.' });
        }

        // Calculate requested leave days (simple)
        const oneDay = 24 * 60 * 60 * 1000;
        const requestedDays = Math.round((eDate - sDate) / oneDay) + 1;

        if (requestedDays > employee.leaveBalance) {
            return res.status(400).json({ message: 'Insufficient leave balance.' });
        }
        const leaveRequest = new Leave({
            employeeId,
            startDate: sDate,
            endDate: eDate,
            reason: reason || 'Not Specified'
        });
        await leaveRequest.save();

        return res.status(201).json({ message: 'Leave applied successfully.', leaveRequest });
    } catch (err) {
        console.error('Error applying leave:', err);
        return res.status(500).json({ message: 'Server error' });
    }
};

//Fetch leave requests by employees

exports.getLeavesByEmployee = async (req, res) => {
    try {
        const { employeeId } = req.query;

        if (!employeeId) {
            return res.status(400).json({ message: 'employeeId query parameter is required.' });
        }

        const leaves = await Leave.find({ employeeId }).sort({ appliedAt: -1 });

        return res.json({ leaves });
    } catch (error) {
        console.error('Error fetching leaves:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};


//Approve or Reject LEave Request

exports.updateLeaveStatus = async (req, res) => {
    try {
        const { leaveId } = req.params;
        const { status } = req.body;
        if (!['approved', 'rejected'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status provided.' });
        }
        const leave = await Leave.findById(leaveId);
        if (!leave) {
            return res.status(404).json({ message: 'Leave request not found.' });
        }
        if (leave.status !== 'pending') {
            return res.status(400).json({ message: 'Only pending leaves can be updated.' });
        }
        leave.status = status;
        await leave.save();
        if (status === 'approved') {
            const employee = await Employee.findById(leave.employeeId);
            const oneDay = 24 * 60 * 60 * 1000;
            const days = Math.round((leave.endDate - leave.startDate) / oneDay) + 1;

            employee.leaveBalance = Math.max(employee.leaveBalance - days, 0);
            await employee.save();
        }
        return res.json({ message: `Leave ${status} successfully.`, leave });

    } catch (err) {
        console.error('Error updating leave status:', err);
        return res.status(500).json({ message: 'Server error' });
    }
};
