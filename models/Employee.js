const mongoose = require('mongoose');


const employeeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    department: { type: String, required: true },
    joiningDate: { type: Date, required: true },
    leaveBalance: { type: Number, default: 12 } // Example starting balance
});


const Employee = mongoose.model('Employee',employeeSchema);


module.exports = Employee;