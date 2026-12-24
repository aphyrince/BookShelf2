import React, { PropsWithChildren } from 'react';
import cn from '../../lib/cn';

const StyleButton = ({ children }: PropsWithChildren) => {
    return (
        <button
            type='button'
            className={cn(
                'grid place-items-center size-8 md:size-10',
                'rounded-xl bg-secondary',
                'text-primary-foreground cursor-pointer',
                'transition-all duration-50 ease-in-out',
                'inset-shadow-[0_-2px_6px] inset-shadow-background',
                'hover:bg-primary',
                'active:scale-95',
                'active:translate-y-0.5',
                'active:inset-shadow-sm',
                'active:bg-info',
            )}
        >
            {children}
        </button>
    );
};

export default StyleButton;
