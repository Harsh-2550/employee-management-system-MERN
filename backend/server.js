import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import authRouter from './routes/userRoute.js';
import connectdb from './config/database.js';
import employeeRouter from './routes/employeeRoute.js';
import departmentRouter from './routes/departmentRoute.js';
import cookieParser from 'cookie-parser';
import leaveRouter from './routes/leaveRoute.js';
import complaintRouter from './routes/complaintRoute.js';
import attendenceRouter from './routes/attendenceRoute.js';
import noticeRouter from './routes/noticeRoute.js';
import payrollRouter from './routes/payrollRoute.js';

dotenv.config();

connectdb()
.then(() => console.log("Mongodb is successfully"))
.catch((error) => console.log("mongodb failed", error));

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cookieParser());
app.use(cors({
	origin: 'http://localhost:5173',
	credentials: true
}));

app.use((req, res, next) => {
	console.log(new Date().getHours() + " " + new Date().getMinutes());
	next();
});

app.use('/api/user', authRouter);
app.use('/api/employee', employeeRouter);
app.use('/api/department', departmentRouter);
app.use('/api/leave', leaveRouter);
app.use('/api/complaint', complaintRouter);
app.use('/api/attendence', attendenceRouter);
app.use('/api/notice', noticeRouter);
app.use('/api/payroll', payrollRouter);

app.listen(PORT, () => console.log(`Server is running on http://locahost:${PORT}`));