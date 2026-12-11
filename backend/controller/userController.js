import User from '../models/userModel.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import Attendence from "../models/attendenceModel.js";
import Leave from "../models/leaveModel.js";
import Complaint from "../models/complaintModel.js";
import Department from '../models/departmentModel.js';

export async function login(req, res) {
	try {
		const { email, password } = req.body;

		const user = await User.findOne({ email }).select("+password");
		if (!user) {
			res.status(404).json({
				success: false,
				message: "User not found"
			});
		}

		const isMatch = await bcrypt.compare(password, user.password);
		if (!isMatch) {
			res.status(401).json({
				success: false,
				message: "Invalid email and password"
			});
		}


		const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

		res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        res.json({ 
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            },
            token: token
        });
	} catch (error) {
		console.log("Internal server error", error);
		res.status(500).json({
			success: false,
			message: 'Internal server error'
		})
	}
}

export async function verify(req, res) {
	try {
		res.status(200).json({
			success: true,
			user: req.user
		});
	} catch (error) {
		console.log("Internal server error", error);
		res.status(500).json({
			success: false,
			message: 'Internal server error'
		})
	}
}

export const logoutUser = (req, res) => {
    try {
        res.clearCookie('token');
        res.status(200).json({ 
            success: true,
            message: 'Logged out successfully' 
        });
    } catch (error) {
        console.error('Internal Server Error logging out user:', error);
        res.status(500).json({
            success: false,
            message: 'Server error' 
        });
    }
};

export async function getDashboardOverview(req, res) {
    try {
        const userId = req.user._id;
        const role = req.user.role;

        // Today's date boundaries (server's local timezone)
        const today = new Date();
        const startOfDay = new Date(today);
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date(today);
        endOfDay.setHours(23, 59, 59, 999);

        // Current month's date boundaries
        const startOfMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            1
        );

        const endOfMonth = new Date(
            today.getFullYear(),
            today.getMonth() + 1,
            1
        );

        // ADMIN DASHBOARD
        if (role === "admin") {
            const [
                totalEmployees,
                todayAttendance,
                pendingLeaves,
                pendingComplaints,
                recentEmployees,
                departments
            ] = await Promise.all([

                User.countDocuments({ role: "employee" }),

                Attendence.aggregate([
                    {
                        $match: {
                            date: {
                                $gte: startOfDay,
                                $lte: endOfDay
                            }
                        }
                    },
                    {
                        $group: {
                            _id: "$status",
                            count: { $sum: 1 }
                        }
                    }
                ]),

                Leave.countDocuments({
                    status: "pending"
                }),

                Complaint.countDocuments({
                    status: "pending"
                }),

                User.find({ role: "employee" })
                    .sort({ createdAt: -1 })
                    .lean(),

                Department.find({})
            ]);

            const attendanceSummary = {
                present: 0,
                absent: 0,
                "half day": 0,
                leave: 0
            };

            todayAttendance.forEach(item => {
                attendanceSummary[item._id] = item.count;
            });

            return res.status(200).json({
                success: true,
                role: "admin",
                data: {
                    totalEmployees,
                    attendance: attendanceSummary,
                    pendingLeaves,
                    pendingComplaints,
                    recentEmployees,
                    departments,
                    totalDepartments: departments.length
                }
            });
        }

        // EMPLOYEE DASHBOARD
        if (role === "employee") {
            const [
                monthlyAttendance,
                myLeaves,
                myComplaints,
                recentAttendance
            ] = await Promise.all([

                Attendence.aggregate([
                    {
                        $match: {
                            employee: userId,
                            date: {
                                $gte: startOfMonth,
                                $lt: endOfMonth
                            }
                        }
                    },
                    {
                        $group: {
                            _id: "$status",
                            count: { $sum: 1 }
                        }
                    }
                ]),

                Leave.countDocuments({
                    employee: userId,
                    status: "pending"
                }),

                Complaint.countDocuments({
                    employee: userId,
                    status: "pending"
                }),

                Attendence.find({
                    employee: userId
                })
                    .sort({ date: -1 })
                    .limit(5)
                    .select("date status")
                    .lean()
            ]);

            const attendanceSummary = {
                present: 0,
                absent: 0,
                "half day": 0,
                leave: 0
            };

            monthlyAttendance.forEach(item => {
                attendanceSummary[item._id] = item.count;
            });

            return res.status(200).json({
                success: true,
                role: "employee",
                data: {
                    monthlyAttendance: attendanceSummary,
                    pendingLeaves: myLeaves,
                    pendingComplaints: myComplaints,
                    recentAttendance
                }
            });
        }

        return res.status(403).json({
            success: false,
            message: "You are not authorized to access this dashboard"
        });

    } catch (error) {
        console.error("Dashboard error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}


export async function changePassword(req, res) {
    try {
        const { oldPassword, newPassword } = req.body;

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            res.status(401).json({
                success: false,
                message: "Invalid email and password"
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        const user = await User.findByIdAndUpdate(user._id, {
            password: hashedPassword
        });

        res.status(200).json({
            success: true,
            message: "Password changed successfully"
        });

    } catch (error) {
        console.error("Dashboard error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}