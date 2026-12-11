import Notice from '../models/noticeModel.js';


export async function getAllNotices(req, res) {
	try {

		const notice = await Notice.find({});

		res.status(200).json({
			success: true,
			data: notice
		})
		
	} catch (error) {
		console.log("Internal server error", error);
		res.status(500).json({
			success: false,
			message: 'Internal server error'
		})
	}
}


export async function createNotice(req, res) {
	try {
		const { title, description, expiryDate, priority } = req.body;

		const notice = await Notice.create({
			admin: req.user._id,
			title,
			description,
			expiryDate,
			priority
		});

		res.status(200).json({
			success: true,
			data: "Notice created successfully"
		})
		
	} catch (error) {
		console.log("Internal server error", error);
		res.status(500).json({
			success: false,
			message: 'Internal server error'
		})
	}
}