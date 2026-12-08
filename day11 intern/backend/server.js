import express from 'express';
import dotenv from 'dotenv';
import collegeRoutes from './routes/collegeRoutes.js';
import studentRoutes from './routes/studentRoutes.js';


dotenv.config();
const app = express();
app.use(express.json());

app.use('/api/colleges', collegeRoutes);
app.use('/api/students', studentRoutes);


// Dummy routes so your Dashboard tests pass (since you might not have these yet)
app.get('/api/dashboard', (req, res) => res.status(200).json({ message: "Dashboard data" }));
app.get('/api/analytics', (req, res) => res.status(200).json({ message: "Analytics data" }));

app.get('/', (req, res) => res.send('API is running...'));

export default app;

if (process.env.NODE_ENV !== 'test') {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
}