import 'server-only';
import { Schema } from 'mongoose';
import Tag from '../db/model.Tag';

export async function getCategories() {
    return await Tag.find().lean();
}

export async function getTagById(id: Schema.Types.ObjectId) {
    return await Tag.findById(id).lean();
}

export async function createTag(newTag: ITag) {
    const tag = new Tag(newTag);

    return await tag.save();
}

export async function updateTag(tagDTO: TagDTO) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { _id, __v, ...updatedTagData } = tagDTO;

    return await Tag.findByIdAndUpdate(tagDTO._id, updatedTagData, {
        new: true,
        runValidators: true,
    });
}

export async function deleteTag(tagDTO: TagDTO) {
    return await Tag.findByIdAndDelete(tagDTO._id);
}
