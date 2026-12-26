import { useState } from 'react';
import useBook from '../hooks/useBook';
import cn from '../lib/cn';
import BookCard from './BookCard';
import ToggleButton from './UI/ToggleButton';
import { FilePlus } from 'lucide-react';
import useAdmin from '../hooks/useAdmin';

const Content = () => {
    const { isLogin } = useAdmin();
    const { books, isChecking } = useBook();

    const [addBookActive, setAddBookActive] = useState(false);

    return (
        <div className='flex flex-col gap-1 md:gap-2 w-full bg-surface p-4 rounded-2xl shadow-lg'>
            <div className='flex gap-2 items-center py-1'>
                <p className='text-lg font-semibold'>All books</p>
                <p className='font-sans font-bold text-foreground-secondary text-lg'>
                    {books && books.length}
                </p>
                <div className='ml-auto'>
                    {isLogin && (
                        <ToggleButton
                            active={addBookActive}
                            type='info'
                            onPress={() => {
                                setAddBookActive((prev) => !prev);
                            }}
                        >
                            <FilePlus className='size-5 md:size-6' />
                        </ToggleButton>
                    )}
                </div>
            </div>
            <div
                className={cn(
                    'flex gap-2 md:gap-4 bg-background p-2 md:p-4 rounded-xl ',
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

            {addBookActive && (
                <div className='flex flex-col gap-2 md:gap-4 w-full p-2 md:p-4 bg-background rounded-xl [&_input]:bg-surface [&_input]:p-2 md:[&_input]:px-4 [&_input]:rounded-xl'></div>
            )}
            <div>
                {books &&
                    books.map((book, idx) => <BookCard key={book._id} idx={idx} item={book} />)}
            </div>
        </div>
    );
};

export default Content;
