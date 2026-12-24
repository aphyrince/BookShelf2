import React from 'react';
import cn from '../lib/cn';
import { EllipsisVertical } from 'lucide-react';

interface Props {
    idx: number;
    item: IBook;
}

const BookCard = ({ idx, item }: Props) => {
    return (
        <div
            className={cn(
                'flex items-center gap-2 md:gap-4 py-1 px-2 md:py-2 md:px-4 border-b border-border',
                '[&>p]:w-14 md:[&>p]:w-20 [&>p]:text-foreground-secondary [&>p]:capitalize [&>p]:text-xs md:[&>p]:text-sm',
            )}
        >
            <div className='flex flex-col items-center justify-center'>
                <p className='text-sm text-foreground-secondary'>{idx}</p>
                {/* <input type='checkbox' /> */}
            </div>
            <div className='flex-1'>
                <p className='text-foreground font-semibold'>{item.title}</p>
                <p className='text-foreground-secondary text-xs'>{item.author}</p>
            </div>
            <p className='text-center'>{item.category}</p>
            <p className='text-center'>{item.readAt?.toLocaleString().slice(2, 12)}</p>
            <p className='text-center'>{1}</p>
            <p className='truncate w-20 not-md:hidden'>{item.comment}</p>
            <div
                className={cn(
                    'grid place-items-center',
                    'w-4 h-full',
                    'transition-all duration-200 cursor-pointer',
                    'hover:scale-150',
                    'group',
                )}
            >
                <EllipsisVertical className='text-foreground-secondary size-4 group-hover:text-info' />
            </div>
        </div>
    );
};

export default BookCard;
