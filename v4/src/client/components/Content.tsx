import { useState } from 'react';
import useBook from '../hooks/useBook';
import { bookGrid } from '../lib/bookGrid';
import cn from '../lib/cn';
import AddBookForm from './AddBookForm';
import BookList from './BookList';
import TagPanel from './TagPanel';
import ToggleButton from './UI/ToggleButton';
import { FilePlus, Tag } from 'lucide-react';
import useAdmin from '../hooks/useAdmin';

const Content = () => {
    const { isLogin } = useAdmin();
    const { books } = useBook();

    const [addBookActive, setAddBookActive] = useState(false);
    const [tagPanelActive, setTagPanelActive] = useState(false);

    return (
        <div className='flex flex-col gap-1 md:gap-2 w-full min-h-0 bg-surface text-foreground p-3 md:p-6 rounded-2xl shadow-lg'>
            <div className='flex gap-2 items-center py-1'>
                <p className='text-base md:text-lg font-semibold'>All books</p>
                <p className='font-mono font-medium text-foreground-secondary text-sm md:text-base'>
                    {books && books.length}
                </p>
                <div className='flex gap-1 md:gap-2 ml-auto'>
                    {isLogin && (
                        <>
                            <ToggleButton
                                active={tagPanelActive}
                                type='info'
                                onPress={() => {
                                    setTagPanelActive((prev) => !prev);
                                }}
                            >
                                <Tag className='size-5 md:size-6' />
                            </ToggleButton>
                            <ToggleButton
                                active={addBookActive}
                                type='info'
                                onPress={() => {
                                    setAddBookActive((prev) => !prev);
                                }}
                            >
                                <FilePlus className='size-5 md:size-6' />
                            </ToggleButton>
                        </>
                    )}
                </div>
            </div>
            <div className='min-h-0 overflow-y-auto'>
                <div
                    className={cn(
                        'hidden sticky top-0 z-10 items-center py-3 rounded-xl bg-background',
                        'text-xs text-foreground-secondary capitalize',
                        bookGrid,
                    )}
                >
                    <input type='checkbox' />
                    <p>book</p>
                    <p className='text-center'>category</p>
                    <p className='text-center'>read at</p>
                    <p className='text-center'>count</p>
                    <p>comment</p>
                </div>

                {isLogin && tagPanelActive && (
                    <TagPanel onClose={() => setTagPanelActive(false)} />
                )}
                {isLogin && addBookActive && (
                    <AddBookForm onClose={() => setAddBookActive(false)} />
                )}
                <BookList />
            </div>
        </div>
    );
};

export default Content;
