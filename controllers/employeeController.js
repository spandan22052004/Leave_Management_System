const Employee = require("../models/Employee");

//Add employee
exports.addEmployee = async (req, res) => {
  try {
    const { name, email, department, joiningDate } = req.body;
    if (!name || !email || !department || !joiningDate) {
      return res.status(400).json({ message: 'All feilds are required' });
    }

    const joinDate = new Date(joiningDate);
    const today = new Date();
    if (joinDate > today) {
      return res.status(400).json({ message: 'Joining date cannot be in the future.' });
    }
    console.log('Checking if email exists...');
    const existingEmployee = await Employee.findOne({ email });
    console.log('existingEmployee:', existingEmployee);

    if (existingEmployee) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    const employee = new Employee({ name, email, department, joiningDate: joinDate });
    await employee.save();
    return res.status(200).json({message:`${employee.name}added Successfully`,employee});
  } catch (err) {
    console.error("Error adding Employee : ", err);
    return res.status(500).json({ message: 'Server error' });
  }
};


// Get employee by ID
exports.getEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID format
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: 'Invalid employee ID.' });
    }

    const employee = await Employee.findById(id);

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found.' });
    }

    return res.json(employee);
  } catch (error) {
    console.error('Error fetching employee:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};


//Get LeaveBalance of an Employee

exports.getLeaveBalance = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(401).json({ message: "Employee not found" });
    }

    return res.json({ message: `You can take ${employee.leaveBalance} leaves more`, employee });

  } catch (err) {
    console.error("Error fetching leaveBalance of employee :", err);
    return res.status(500).json({ message: 'Server error' });
  }
}