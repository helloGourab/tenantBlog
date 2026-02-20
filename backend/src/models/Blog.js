import mongoose from 'mongoose';

const BlogSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    authorId: { type: String, required: true },
    orgId: { type: String, required: true, index: true },
}, { timestamps: true });

export default mongoose.model('Blog', BlogSchema);