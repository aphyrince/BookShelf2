'use client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import requestJSON from '../lib/requestJSON';

const bookKey = ['book'] as const;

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
        mutationFn: ({ id, updatedBook }: { id: string; updatedBook: IBook }) =>
            requestJSON<BookDTO>('/api/book', {
                method: 'PUT',
                body: JSON.stringify({ ...updatedBook, _id: id }),
            }),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: bookKey }),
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

const parseBooks = (books: BookDTO[]) => books.map(parseBook);
