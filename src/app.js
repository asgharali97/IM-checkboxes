import express from 'express';
import cookieParser from 'cookie-parser';

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(express.static('public')); 

// Routes
import authRoutes from './routes/authRoutes.js';
import checkboxRoutes from './routes/checkboxRoutes.js';

app.use('/auth', authRoutes);
app.use('/api', checkboxRoutes);

export default app;