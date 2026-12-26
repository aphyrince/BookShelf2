import 'server-only';
import Tag from '../db/model.Tag';
import { documentIdSchema, objectIdSchema } from '../schemas/common.schema';
import { tagInputSchema, tagUpdateSchema } from '../schemas/tag.schema';

export async function getTags() {
    return await Tag.find().lean();
}

export async function getTagById(id: string) {
    return await Tag.findById(objectIdSchema.parse(id)).lean();
}

export async function createTag(newTag: ITag) {
    const tag = new Tag(tagInputSchema.parse(newTag));

    return await tag.save();
}

export async function updateTag(tagDTO: TagDTO) {
    const { _id, ...updatedTagData } = tagUpdateSchema.parse(tagDTO);

    return await Tag.findByIdAndUpdate(_id, updatedTagData, {
        returnDocument: 'after',
        runValidators: true,
    });
}

export async function deleteTag(tagDTO: TagDTO) {
    const { _id } = documentIdSchema.parse(tagDTO);

    return await Tag.findByIdAndDelete(_id);
}
