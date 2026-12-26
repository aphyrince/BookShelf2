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

// JSON 응답의 날짜는 문자열이므로 BookDTO 타입에 맞게 Date로 바꿉니다.
function parseBook(book: BookDTO): BookDTO {
    return { ...book, readAt: book.readAt?.map((date) => new Date(date)) };
}

export async function refreshBook() {
    useBook.setState({ loading: true, error: null });
    try {
        const data = await requestJSON<BookDTO[]>('/api/book');
        useBook.setState({ books: data.map(parseBook) });
    } catch (error) {
        useBook.setState({ error: getErrorMessage(error) });
    } finally {
        useBook.setState({ loading: false });
    }
}

export async function addBook(input: IBook) {
    useBook.setState({ error: null });
    try {
        const data = await requestJSON<BookDTO>('/api/book', {
            method: 'POST',
            body: JSON.stringify(input),
        });
        const book = parseBook(data);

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
        return parseBook(await requestJSON<BookDTO>(`/api/book/${encodeURIComponent(id)}`));
    } catch (error) {
        useBook.setState({ error: getErrorMessage(error) });
        throw error;
    }
}

export async function updateBook(id: string, input: BookDTO) {
    useBook.setState({ error: null });
    try {
        const data = await requestJSON<BookDTO>('/api/book', {
            method: 'PUT',
            body: JSON.stringify({ ...input, _id: id }),
        });
        const book = parseBook(data);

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
        await requestJSON<BookDTO>('/api/book', {
            method: 'DELETE',
            body: JSON.stringify({ _id: id }),
        });
        const prevBooks = useBook.getState().books || [];
        useBook.setState({ books: prevBooks.filter((item) => item._id !== id) });
    } catch (error) {
        useBook.setState({ error: getErrorMessage(error) });
        throw error;
    }
}
