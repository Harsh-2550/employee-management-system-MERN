import Leave from '../models/leaveModel.js';

export async function getAllLeave(req, res) {
	try {

		if (req.user.role == 'admin') {
			const leaves = await Leave.find().populate('employee').lean();
			res.status(200).json({
				success: true,
				data: leaves
			})
		}	else {
			const leaves = await Leave.find({ _id: req.user._id}).populate('employee').lean();
			res.status(200).json({
				success: true,
				data: leaves
			})
		}
		
	} catch (error) {
		console.log("Internal server error", error);
		res.status(500).json({
			success: false,
			message: 'Internal server error'
		})
	}
}

export async function getLeaveById(req, res) {
	try {
		const { id } = req.params;
		const leaves = await Leave.findById(id).populate('employee').lean();

		res.status(200).json({
			success: true,
			data: leaves
		})
	} catch (error) {
		console.log("Internal server error", error);
		res.status(500).json({
			success: false,
			message: 'Internal server error'
		})
	}
}

export async function createLeave(req, res) {
	try {
		const { leaveType, startDate, endDate, totalDays, reason } = req.body;

		const leave = await Leave.create({
			employee: req.user._id,
			leaveType,
			startDate,
			endDate,
			totalDays,
			reason,
		});

		res.status(201).json({
			success: true,
			message: "leave created successfully"
		});
	} catch (error) {
		console.log("Internal server error", error);
		res.status(500).json({
			success: false,
			message: 'Internal server error'
		})
	}
}

export async function updateLeaveById(req, res) {
	try {
		const { id } = req.params;
		const { leaveType, startDate, endDate, totalDays, reason, status } = req.body;

		const leave = await Leave.findByIdAndUpdate(id, {
			leaveType,
			startDate,
			endDate,
			totalDays,
			reason,
			status: req.user.role === 'admin' ? status : ""
		});

		if (!leave) {
			res.status(400).json({
				success: false,
				message: "leave Update failed"
			})
		}

		res.status(200).json({
			success: true,
			message: "leave update successfully"
		})
	} catch (error) {
		console.log("Internal server error", error);
		res.status(500).json({
			success: false,
			message: 'Internal server error'
		})
	}
}

export async function deleteLeaveBYId(req, res) {
	try {
		const { id } = req.params;

		const leave = await Leave.findByIdAndDelete(id);

		if (!leave) {
			res.status(400).json({
				success: false,
				message: "leave Delete failed"
			})
		}

		res.status(200).json({
			success: true,
			message: "leave delete successfully"
		})

	} catch (error) {
		console.log("Internal server error", error);
		res.status(500).json({
			success: false,
			message: 'Internal server error'
		})
	}
}