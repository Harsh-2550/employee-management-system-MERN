import mongoose from 'mongoose';

const attendenceSchema = new mongoose.Schema({
	employee: {
		type: mongoose.Schema.Types.ObjectId,
		ref: 'User',
		required: true,
	},
	date: {
		type: Date,
		default: Date.now(),
	},
	status: {
		type: String,
		enum: ['present', 'absent', 'half day', 'leave'],
		required: true,
	}
}, {
	timestamps: true
});

export default mongoose.model('Attendence', attendenceSchema);