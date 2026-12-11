import connectdb from './config/database.js';
import User from './models/userModel.js';
import bcrypt from 'bcrypt';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

async function seed() {
	try {
		await connectdb();
		console.log('Mongodb is successfully');

		const hashPassword = await bcrypt.hash('admin', 12);

		await User.findOneAndUpdate(
			{ email: 'admin@gmail.com' },
			{
				name: 'admin',
				email: 'admin@gmail.com',
				password: hashPassword,
				role: 'admin',
			},
			{ upsert: true, returnDocument: 'after', runValidators: true },
		);

		console.log('Admin user seeded successfully');
	} catch (error) {
		console.error('Seeding failed:', error);
		process.exitCode = 1;
	} finally {
		await mongoose.disconnect();
	}
}

await seed();