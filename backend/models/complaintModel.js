import mongoose from 'mongoose';

const complaintSchema = new mongoose.Schema({
	employee: {
		type: mongoose.Schema.Types.ObjectId,
		ref: 'User',
		required: true,
	},
	title: {
		type: String,
		required: true,
	},
	description: {
		type: String,
		required: true,
	},
	status: {
		type: String,
		enum: ["Pending", "Approved", "Rejected", "Cancelled"],
        default: "Pending",
	},
	adminRemark: {
		type: String,
	}
}, {
	timestamps: true
});

export default mongoose.model('Complaint', complaintSchema);