import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
	name: {
		type: String,
		required: true,
	},
	email: {
		type: String,
		required: true,
		unique: true,
	},
	password: {
		type: String,
		required: true,
		select: false,
	},
	role: {
		type: String,
		enum: ['admin', 'employee'],
		default: 'employee',
	},
	department: {
		type: mongoose.Schema.Types.ObjectId,
		ref: 'Department',
		required: true,
	},
	designation: String,
	joiningDate: Date,
});

export default mongoose.model("User", userSchema);