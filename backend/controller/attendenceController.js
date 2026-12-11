import Attendence from '../models/attendenceModel.js';

export async function getAllEmployeesAttendence(req, res) {
	try {
		const { date } = req.params;
		const startDate = new Date(`${date}T00:00:00.000`);
        const endDate = new Date(`${date}T23:59:59.999`);

        const attendences = await Attendence.find({
            date: {
                $gte: startDate,
                $lte: endDate
            }
        })
        .populate("employee")
        .sort({ date: -1 })
        .lean();

		// if (!attendences) {
		// 	res.status(404).json({
		// 		success: false,
		// 		message: "employee's attendences not found"
		// 	})
		// }

		res.status(200).json({
			success: true,
			data: attendences
		})
	} catch (error) {
		console.log("Internal server error", error);
		res.status(500).json({
			success: false,
			message: 'Internal server error'
		})
	}
}

export async function getEmployeeAttendenceById(req, res) {
	try {
		const { _id } = req.user;
		const attendences = await Attendence.find({ _id }).populate('employee').lean();
		
		res.status(200).json({
			success: true,
			data: attendences
		})
	} catch (error) {
		console.log("Internal server error", error);
		res.status(500).json({
			success: false,
			message: 'Internal server error'
		})
	}
}

export async function createAllEmployeesAttendence(req, res) {
	try {
		const { attendence } = req.body;
		const attendences = await Attendence.insertMany(attendence);

		if (!attendences) {
			res.status(404).json({
				success: false,
				message: "employee's attendences marking failed"
			})
		}

		res.status(200).json({
			success: true,
			message: "employee's attendences marking successfully"
		})
	} catch (error) {
		console.log("Internal server error", error);
		res.status(500).json({
			success: false,
			message: 'Internal server error'
		})
	}
}

export async function updateEmployeesAttendence(req, res) {
	try {
		const { date, records } = req.body;
		
		const normalizedDate = new Date(date);

		const startDate = new Date(`${date}T00:00:00.000`);
		const endDate = new Date(`${date}T23:59:59.999`);

		const operations = records.map(item => ({
	    		updateOne: {
	        		filter: {
	            		employee: item.employeeId,
		            	date: {
		                	$gte: startDate,
		                	$lte: endDate
		            	}
		        	},
			        update: {
			            $set: {
			                status: item.status
			            }
			        },
	        		upsert: true
	    		}
		}));

		const attendences = await Attendence.bulkWrite(operations);

		res.status(200).json({
			success: true,
			message: "employee's attendences marking successfully"
		})
	} catch (error) {
		console.log("Internal server error", error);
		res.status(500).json({
			success: false,
			message: 'Internal server error'
		})
	}
}