import useAdmin from '../hooks/useAdmin';
import useBook from '../hooks/useBook';
import useTag from '../hooks/useTag';
import getErrorMessage from '../lib/getErrorMessage';
import BookCard from './BookCard';

const BookList = () => {
    const { isLogin } = useAdmin();
    const { books, isChecking, loadError, updateBook, deleteBook, loading } = useBook();
    const { tags } = useTag();

    const handleDelete = (book: BookDTO) => {
        if (!confirm(`'${book.title}'을(를) 삭제할까요?`)) return;

        deleteBook(book._id, { onError: (error) => alert(getErrorMessage(error)) });
    };

    const handleUpdate = (book: BookDTO, changes: Partial<IBook>) => {
        const { title, author, tag, readAt, comment } = { ...book, ...changes };

        updateBook(
            { id: book._id, updatedBook: { title, author, tag, readAt, comment } },
            { onError: (error) => alert(getErrorMessage(error)) },
        );
    };

    if (isChecking) {
        return (
            <div role='status' aria-label='책 목록을 불러오는 중'>
                {Array.from({ length: 8 }, (_, idx) => (
                    <div
                        key={idx}
                        className='flex flex-col gap-2 py-2 px-2 md:px-4 border-b border-border animate-pulse'
                    >
                        <div className='h-4 w-1/2 rounded bg-secondary' />
                        <div className='h-3 w-1/4 rounded bg-secondary' />
                    </div>
                ))}
            </div>
        );
    }

    if (!books) {
        return (
            <p role='alert' className='py-8 text-center text-danger'>
                {getErrorMessage(loadError)}
            </p>
        );
    }

    if (books.length === 0) {
        return <p className='py-8 text-center text-foreground-secondary'>등록된 책이 없습니다.</p>;
    }

    return (
        <ul>
            {books.map((book, idx) => (
                <BookCard
                    key={book._id}
                    idx={idx + 1}
                    item={book}
                    tags={tags}
                    onUpdate={isLogin ? (changes) => handleUpdate(book, changes) : undefined}
                    onDelete={isLogin ? () => handleDelete(book) : undefined}
                    disabled={loading}
                />
            ))}
        </ul>
    );
};

export default BookList;
