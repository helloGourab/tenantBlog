import express from 'express';
import Blog from '../models/Blog.js';
import { requireAuth } from '@clerk/express';

const router = express.Router();

// Create a blog for the active org
router.post('/', requireAuth(), async (req, res) => {
    const { orgId, userId } = req.auth;

    // requireAuth handles userId, but we must check orgId manually
    if (!orgId) return res.status(403).json({ error: "No organization selected" });

    try {
        const blog = await Blog.create({
            title: req.body.title,      // Better to be explicit
            content: req.body.content,  // than to spread everything
            orgId: orgId,               // Overwrites anything in body
            authorId: userId            // Overwrites anything in body
        });
        res.status(201).json(blog);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get blogs ONLY for the active org
router.get('/', requireAuth(), async (req, res) => {
    const { orgId } = req.auth;

    if (!orgId) return res.status(403).json({ error: "No organization selected" });

    try {
        const blogs = await Blog.find({ orgId }).sort({ createdAt: -1 });
        res.json(blogs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;