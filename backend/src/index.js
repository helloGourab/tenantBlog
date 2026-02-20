import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { clerkMiddleware } from '@clerk/express';
import blogRoutes from './routes/blogRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Clerk check
if (!process.env.CLERK_PUBLISHABLE_KEY || !process.env.CLERK_SECRET_KEY) {
    throw new Error('Missing Clerk Environment Variables');
}

// Middleware
app.use(cors());
app.use(express.json());

// clerkMiddleware must be placed before your routes
// It parses the JWT from the Authorization header
app.use(clerkMiddleware());

// Routes
app.use('/api/blogs', blogRoutes);

// Health Check
app.get('/health', (req, res) => res.send('Server is up'));

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✅ Connected to MongoDB');
        app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
    })
    .catch(err => {
        console.error('❌ MongoDB connection error:', err);
        process.exit(1);
    });