'use client';
import { create } from 'zustand';
import requestJSON from '../lib/requestJSON';
import getErrorMessage from '../lib/getErrorMessage';

interface BookState {
    books: BookDTO[] | null;
    loading: boolean;
    error: string | null;
}

export const useBook = create<BookState>()(() => ({
    books: null,
    loading: false,
    error: null,
}));

export async function refreshBook() {
    useBook.setState({ loading: true, error: null });
    try {
        const data = await requestJSON<BookDTO[]>('/api/books');
        useBook.setState({ books: data });
    } catch (error) {
        useBook.setState({ error: getErrorMessage(error) });
    } finally {
        useBook.setState({ loading: false });
    }
}

export async function addBook(input: IBook) {
    useBook.setState({ error: null });
    try {
        const book = await requestJSON<BookDTO>('/api/books', {
            method: 'POST',
            body: JSON.stringify(input),
        });

        const prevBooks = useBook.getState().books || [];
        useBook.setState({ books: [...prevBooks, book] });
        return book;
    } catch (error) {
        useBook.setState({ error: getErrorMessage(error) });
        throw error;
    }
}

export async function getBook(id: string) {
    useBook.setState({ error: null });
    try {
        return await requestJSON<BookDTO>(`/api/books/${encodeURIComponent(id)}`);
    } catch (error) {
        useBook.setState({ error: getErrorMessage(error) });
        throw error;
    }
}

export async function updateBook(id: string, input: BookDTO) {
    useBook.setState({ error: null });
    try {
        const book = await requestJSON<BookDTO>(`/api/books/${encodeURIComponent(id)}`, {
            method: 'PUT',
            body: JSON.stringify(input),
        });

        const prevBooks = useBook.getState().books || [];
        useBook.setState({ books: prevBooks.map((item) => (item._id === id ? book : item)) });
        return book;
    } catch (error) {
        useBook.setState({ error: getErrorMessage(error) });
        throw error;
    }
}

export async function deleteBook(id: string) {
    useBook.setState({ error: null });
    try {
        await requestJSON<{ success: true }>(`/api/books/${encodeURIComponent(id)}`, {
            method: 'DELETE',
        });
        const prevBooks = useBook.getState().books || [];
        useBook.setState({ books: prevBooks.filter((item) => item._id !== id) });
    } catch (error) {
        useBook.setState({ error: getErrorMessage(error) });
        throw error;
    }
}
