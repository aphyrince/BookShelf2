import cn from '../lib/cn';
import BookCard from './BookCard';

const dummyBooks = [
    {
        title: '돼지',
        author: '돼에에ㅔ지',
        category: '돼ㅅ',
        readAt: [new Date()],
        comment: '돼에에에지ㅇㅇㅇㅇ',
    },
    {
        title: '돼지',
        author: '돼에에ㅔ지',
        category: '돼ㅅ',
        readAt: [new Date()],
        comment: '돼에에에지ㅇㅇㅇㅇ',
    },
    {
        title: '돼지',
        author: '돼에에ㅔ지',
        category: '돼ㅅ',
        readAt: [new Date()],
        comment: '돼에에에지ㅇㅇㅇㅇ',
    },
    {
        title: '돼지',
        author: '돼에에ㅔ지',
        category: '돼ㅅ',
        readAt: [new Date()],
        comment: '돼에에에지ㅇㅇㅇㅇ',
    },
];

const Content = () => {
    return (
        <div className='flex flex-col gap-1 md:gap-2 w-full bg-surface p-4 rounded-2xl shadow-lg'>
            <div className='flex gap-2 items-center py-1'>
                <p className='text-lg font-semibold'>All books</p>
                <p className='font-sans font-bold text-foreground-secondary text-lg'>15</p>
            </div>
            <div
                className={cn(
                    'flex gap-2 md:gap-4 bg-background p-2 md:p-4 rounded-3xl ',
                    '[&>p]:w-14 md:[&>p]:w-20 [&>p]:text-foreground-secondary [&>p]:capitalize [&>p]:text-xs md:[&>p]:text-sm',
                )}
            >
                <input type='checkbox' />
                <p className='flex-1'>book</p>
                <p className='text-center'>category</p>
                <p className='text-center'>read at</p>
                <p className='text-center'>count</p>
                <p className='not-md:hidden'>comment</p>
                <span className='w-4'></span>
            </div>
            <div className='flex flex-col '>
                {dummyBooks.map((book, idx) => (
                    <BookCard idx={idx} item={book} key={idx} />
                ))}
            </div>
        </div>
    );
};

export default Content;
