import express from 'express';
import cors from 'cors';
import connectDB from './Helper/ConnectDB.js';
import userRoutes from './Routes/UserRoutes.js';
import financeRoutes from './Routes/FinanceRoutes.js';

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/finance', financeRoutes);

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});