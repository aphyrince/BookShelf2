import { useState } from 'react';
import useBook from '../hooks/useBook';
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
        <div className='flex flex-col gap-1 md:gap-2 w-full min-h-0 bg-surface text-foreground p-4 rounded-2xl shadow-lg'>
            <div className='flex gap-2 items-center py-1'>
                <p className='text-lg font-semibold'>All books</p>
                <p className='font-sans font-bold text-foreground-secondary text-lg'>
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
                        'sticky top-0 z-10',
                        'flex gap-2 md:gap-4 bg-background p-2 md:p-4 rounded-xl ',
                        '[&>p]:w-14 md:[&>p]:w-20 [&>p]:text-foreground-secondary [&>p]:capitalize [&>p]:text-xs md:[&>p]:text-sm',
                    )}
                >
                    <input type='checkbox' className='w-6' />
                    <p className='flex-1'>book</p>
                    <p className='text-center'>category</p>
                    <p className='text-center'>read at</p>
                    <p className='w-8! md:w-20! text-center'>count</p>
                    <p className='not-md:hidden'>comment</p>
                    <span className='w-4'></span>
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
