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
        return await requestJSON<TagDTO>(`/api/category/${encodeURIComponent(id)}`);
    } catch (error) {
        useTag.setState({ error: getErrorMessage(error) });
        throw error;
    }
}

export async function updateTag(id: string, input: ITag) {
    useTag.setState({ error: null });
    try {
        const tag = await requestJSON<TagDTO>(`/api/category/${encodeURIComponent(id)}`, {
            method: 'PUT',
            body: JSON.stringify(input),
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
        await requestJSON<{ success: true }>(`/api/category/${encodeURIComponent(id)}`, {
            method: 'DELETE',
        });
        const prevTags = useTag.getState().tags || [];
        useTag.setState({ tags: prevTags.filter((item) => item._id !== id) });
    } catch (error) {
        useTag.setState({ error: getErrorMessage(error) });
        throw error;
    }
}
