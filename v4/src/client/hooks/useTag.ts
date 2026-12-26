'use client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import requestJSON from '../lib/requestJSON';
import { bookKey } from './useBook';

const tagKey = ['tag'] as const;

export default function useTag() {
    const queryClient = useQueryClient();

    const {
        data: tags,
        isPending: isChecking,
        error: loadError,
    } = useQuery({
        queryKey: tagKey,
        queryFn: () => requestJSON<TagDTO[]>('/api/tag'),

        staleTime: Infinity,
    });

    const addMutation = useMutation({
        mutationFn: (newTag: ITag) =>
            requestJSON<TagDTO>('/api/tag', {
                method: 'POST',
                body: JSON.stringify(newTag),
            }),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: tagKey }),
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, updatedTag }: { id: string; updatedTag: ITag }) =>
            requestJSON<TagDTO>('/api/tag', {
                method: 'PUT',
                body: JSON.stringify({ ...updatedTag, _id: id }),
            }),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: tagKey }),
    });

    const deleteMutation = useMutation({
        mutationFn: (id: string) =>
            requestJSON<TagDTO>('/api/tag', {
                method: 'DELETE',
                body: JSON.stringify({ _id: id }),
            }),
        // 태그를 삭제하면 서버에서 책에 지정된 태그도 해제됩니다.
        onSuccess: () =>
            Promise.all([
                queryClient.invalidateQueries({ queryKey: tagKey }),
                queryClient.invalidateQueries({ queryKey: bookKey }),
            ]),
    });

    return {
        tags,
        isChecking,
        addTag: addMutation.mutate,
        updateTag: updateMutation.mutate,
        deleteTag: deleteMutation.mutate,
        loading: addMutation.isPending || updateMutation.isPending || deleteMutation.isPending,
        loadError,
        addError: addMutation.error,
        updateError: updateMutation.error,
        deleteError: deleteMutation.error,
    };
}
