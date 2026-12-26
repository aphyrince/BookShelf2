import 'server-only';
import mongoose, { Schema } from 'mongoose';

const tagSchema = new Schema<ITag>(
    {
        name: { type: String, required: true, unique: true },
        color: { type: String, required: true },
        bg: { type: String, required: true },
        darkColor: { type: String, required: true },
        darkBg: { type: String, required: true },
    },
    { timestamps: true },
);

const Tag = mongoose.model<ITag>('Tag', tagSchema);

export default Tag;
