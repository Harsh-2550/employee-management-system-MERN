import Complaint from '../models/complaintModel.js';

export async function getAllComplaints(req, res) {
	try {
		let complaints;
		if (req.user.role === 'admin') {
			complaints = await Complaint.find({ }).populate('employee').lean();
		}	else {
			complaints = await Complaint.find({ _id: req.user._id}).populate('employee').lean();
		}

		res.status(200).json({
			success: true,
			data: complaints
		})
	} catch (error) {
		console.log("Internal server error", error);
		res.status(500).json({
			success: false,
			message: 'Internal server error'
		})
	}
}

export async function getComplaintById(req, res) {
	try {
		const { id } = req.params;
		const complaints = await Complaint.findById(id).populate('User').lean();

		res.status(200).json({
			success: true,
			data: complaints
		})
	} catch (error) {
		console.log("Internal server error", error);
		res.status(500).json({
			success: false,
			message: 'Internal server error'
		})
	}
}

export async function createcomplaint(req, res) {
	try {
		const { title, description } = req.body;

		const complaints = await Complaint.create({
			employee: req.user._id,
			title,
			description
		});

		res.status(201).json({
			success: true,
			message: "Complaint created successfully"
		});
	} catch (error) {
		console.log("Internal server error", error);
		res.status(500).json({
			success: false,
			message: 'Internal server error'
		})
	}
}

export async function updateComplaintById(req, res) {
	try {
		const { id } = req.params;
		const { title, description } = req.body;

		const complaint = await Complaint.findByIdAndUpdate(id, {
			title,
			description
		});

		if (!complaint) {
			res.status(400).json({
				success: false,
				message: "Complaint Update failed"
			})
		}

		res.status(200).json({
			success: true,
			message: "Complaint update successfully"
		})
	} catch (error) {
		console.log("Internal server error", error);
		res.status(500).json({
			success: false,
			message: 'Internal server error'
		})
	}
}

export async function deleteComplaintById(req, res) {
	try {
		const { id } = req.params;

		const complaint = await Complaint.findByIdAndDelete(id);

		if (!complaint) {
			res.status(400).json({
				success: false,
				message: "Complaint Delete failed"
			})
		}

		res.status(200).json({
			success: true,
			message: "Complaint delete successfully"
		})

	} catch (error) {
		console.log("Internal server error", error);
		res.status(500).json({
			success: false,
			message: 'Internal server error'
		})
	}
}