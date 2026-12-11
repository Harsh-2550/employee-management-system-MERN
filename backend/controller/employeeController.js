import User from '../models/userModel.js';
import Department from '../models/departmentModel.js';
import { writeUser } from '../services/passwordLogger.js';
import { generateRandomString } from '../utils/utils.js';
import bcrypt from 'bcrypt';


export async function getAllEmployees(req, res) {
    try {
        const users = await User.find({
            role: 'employee'
        }).populate('department').lean();

        // const department = await Department.find({}).lean();

        // const newUser = users.map((emp) => {
        //     const dept = department.find((dep) => dep._id.toString() == emp.department?.toString());
        //     return {...emp, department: dept || null};
        // })

        // const user = await User.find({ role: 'employee'});

        res.status(200).json({
            success: true,
            users: users
        })
    }   catch (error) {
        console.error('Internal Server Error creating employee:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
}

export async function getEmployeeById(req, res) {
    try {
        const { id } = req.params;
        const users = await User.findOne({
            _id: id,
            role: 'employee'
        }).populate('department').lean();

        // const department = await Department.find({}).lean();

        // const newUser = users.map((emp) => {
        //     const dept = department.find((dep) => dep._id.toString() == emp.department?.toString());
        //     return {...emp, department: dept || null};
        // })

        // const user = await User.find({ role: 'employee'});

        res.status(200).json({
            success: true,
            users: users
        })
    }   catch (error) {
        console.error('Internal Server Error creating employee:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
}

export const createEmployee = async (req, res) => {
    try {
        const { name, email, department, designation, joiningDate } = req.body;
        const user = await User.findOne({ email });
        if (user) {
            return res.status(404).json({ success: false, message: 'User already exists' });
        }

        const departmentDoc = await Department.findById(department);

        if (!departmentDoc) {
            return res.status(404).json({ success: false, message: 'Department not found' });
        }

        const password = generateRandomString(8);
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({ name, email, password: hashedPassword, department, designation, joiningDate });
        await newUser.save();

        // Send welcome email to the new employee
        writeUser({ name, email , password });

        res.status(201).json({ success: true, message: 'Employee created successfully', user: newUser });
    } catch (error) {
        console.error('Internal Server Error creating employee:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

export const updateEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, department, designation, joiningDate } = req.body;
        const employee = await User.findById(id);
        if (!employee) {
            return res.status(404).json({ success: false, message: 'Employee not found' });
        }
        employee.lastName = name || employee.name;
        employee.email = email || employee.email;
        employee.department = department || employee.department;
        employee.designation = designation || employee.designation;
        employee.joiningDate = joiningDate || employee.joiningDate;
        await employee.save();
        res.json({ success: true, message: 'Employee updated successfully', employee });
    } catch (error) {
        console.error('Internal Server Error updating employee:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

export const deleteEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const employee = await User.findByIdAndDelete(id);
        if (!employee) {
            return res.status(404).json({ success: false, message: 'Employee not found' });
        }

        res.json({ success: true, message: 'Employee deleted successfully' });
    } catch (error) {
        console.error('Internal Server Error deleting employee:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};