'use client';

import { create } from 'zustand';
import requestJSON from '../lib/requestJSON';
import getErrorMessage from '../lib/getErrorMessage';

interface TagState {
    tags: TagDTO[] | null;
    loading: boolean;
    error: string | null;
}

export const useTag = create<TagState>()(() => ({
    tags: [],
    loading: false,
    error: null,
}));

export function getTagById(tagId: string) {
    return useTag.getState().tags?.find((item) => item._id === tagId) || null;
}

export async function refreshTag() {
    useTag.setState({ loading: true, error: null });
    try {
        const data = await requestJSON<TagDTO[]>('/api/category');
        useTag.setState({ tags: data });
    } catch (error) {
        useTag.setState({ error: getErrorMessage(error) });
    } finally {
        useTag.setState({ loading: false });
    }
}

export async function addTag(input: ITag) {
    useTag.setState({ error: null });
    try {
        const tag = await requestJSON<TagDTO>('/api/category', {
            method: 'POST',
            body: JSON.stringify(input),
        });

        const prevtags = useTag.getState().tags || [];
        useTag.setState({ tags: [...prevtags, tag] });
        return tag;
    } catch (error) {
        useTag.setState({ error: getErrorMessage(error) });
        throw error;
    }
}

export async function getTag(id: string) {
    useTag.setState({ error: null });
    try {
        // 서버에 태그 하나만 조회하는 주소가 없어 목록에서 찾습니다.
        const tags = await requestJSON<TagDTO[]>('/api/category');
        const tag = tags.find((item) => item._id === id);
        if (!tag) throw new Error('태그를 찾을 수 없습니다.');

        return tag;
    } catch (error) {
        useTag.setState({ error: getErrorMessage(error) });
        throw error;
    }
}

export async function updateTag(id: string, input: ITag) {
    useTag.setState({ error: null });
    try {
        const tag = await requestJSON<TagDTO>('/api/category', {
            method: 'PUT',
            body: JSON.stringify({ ...input, _id: id }),
        });

        const prevTags = useTag.getState().tags || [];
        useTag.setState({ tags: prevTags.map((item) => (item._id === id ? tag : item)) });
        return tag;
    } catch (error) {
        useTag.setState({ error: getErrorMessage(error) });
        throw error;
    }
}

export async function deleteTag(id: string) {
    useTag.setState({ error: null });
    try {
        await requestJSON<TagDTO>('/api/category', {
            method: 'DELETE',
            body: JSON.stringify({ _id: id }),
        });
        const prevTags = useTag.getState().tags || [];
        useTag.setState({ tags: prevTags.filter((item) => item._id !== id) });
    } catch (error) {
        useTag.setState({ error: getErrorMessage(error) });
        throw error;
    }
}
