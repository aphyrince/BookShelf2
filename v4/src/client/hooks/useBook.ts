'use client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import requestJSON from '../lib/requestJSON';

export const bookKey = ['book'] as const;
const updateBookKey = ['update-book'] as const;

export default function useBook() {
    const queryClient = useQueryClient();

    const {
        data: books,
        isPending: isChecking,
        error: loadError,
    } = useQuery({
        queryKey: bookKey,
        queryFn: () => requestJSON<BookDTO[]>('/api/book'),
        select: parseBooks,
        staleTime: Infinity,
    });

    const addMutation = useMutation({
        mutationFn: (newBook: IBook) =>
            requestJSON<BookDTO>('/api/book', {
                method: 'POST',
                body: JSON.stringify(newBook),
            }),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: bookKey }),
    });

    const updateMutation = useMutation({
        mutationKey: updateBookKey,
        mutationFn: ({ id, updatedBook }: { id: string; updatedBook: IBook }) =>
            requestJSON<BookDTO>('/api/book', {
                method: 'PUT',
                body: JSON.stringify({ ...updatedBook, _id: id }),
            }),
        // 책 전체를 보내므로, 연속으로 수정해도 순서대로 저장되게 합니다.
        scope: { id: 'update-book' },
        // 응답을 기다리는 동안 이전 값이 보이지 않도록 먼저 화면에 반영합니다.
        onMutate: async ({ id, updatedBook }) => {
            await queryClient.cancelQueries({ queryKey: bookKey });
            const previousBooks = queryClient.getQueryData<BookDTO[]>(bookKey);
            queryClient.setQueryData<BookDTO[]>(bookKey, (books) =>
                books?.map((book) => (book._id === id ? { ...book, ...updatedBook } : book)),
            );
            return { previousBooks };
        },
        onError: (_error, _variables, context) => {
            queryClient.setQueryData(bookKey, context?.previousBooks);
        },
        // 뒤에 대기 중인 수정이 있으면, 아직 저장되지 않은 값이 서버의 이전 값으로 덮이지 않게
        // 마지막 수정이 끝난 뒤에만 다시 불러옵니다.
        onSettled: () => {
            if (queryClient.isMutating({ mutationKey: updateBookKey }) === 1) {
                return queryClient.invalidateQueries({ queryKey: bookKey });
            }
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (id: string) =>
            requestJSON<BookDTO>('/api/book', {
                method: 'DELETE',
                body: JSON.stringify({ _id: id }),
            }),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: bookKey }),
    });

    return {
        books,
        isChecking,
        addBook: addMutation.mutate,
        updateBook: updateMutation.mutate,
        deleteBook: deleteMutation.mutate,
        loading: addMutation.isPending || updateMutation.isPending || deleteMutation.isPending,
        loadError,
        addError: addMutation.error,
        updateError: updateMutation.error,
        deleteError: deleteMutation.error,
    };
}

function parseBook(book: BookDTO): BookDTO {
    return { ...book, readAt: book.readAt?.map((date) => new Date(date)) };
}

// 읽은 날짜가 없는 책은 0이 되어 맨 뒤로 갑니다.
const getLastReadTime = (book: BookDTO) =>
    Math.max(0, ...(book.readAt ?? []).map((date) => date.getTime()));

// 마지막으로 읽은 날짜가 최근인 책부터 보여줍니다.
const parseBooks = (books: BookDTO[]) =>
    books.map(parseBook).toSorted((a, b) => getLastReadTime(b) - getLastReadTime(a));
