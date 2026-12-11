import mongoose from 'mongoose';

async function connectdb() {
	const mongoUri = process.env.MONGODB_URI || process.env.MONOGODB_URI;

	if (!mongoUri) {
		throw new Error('MongoDB connection URI is missing. Set MONGODB_URI or MONOGODB_URI.');
	}

	return mongoose.connect(mongoUri);
}

export default connectdb;