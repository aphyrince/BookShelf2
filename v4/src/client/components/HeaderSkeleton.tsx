import cn from '../lib/cn';

const HeaderSkeleton = () => {
    return (
        <div className='flex w-full items-center md:py-2'>
            <h1 className='flex-1 text-foreground text-lg md:text-3xl font-serif font-bold'>안정호의 책장</h1>
            <div className='flex gap-1 items-center md:gap-2'>
                <div
                    className={cn(
                        'grid place-items-center size-8 md:size-10',
                        'rounded-xl bg-secondary',
                        'animate-pulse',
                    )}
                />
                <div
                    className={cn(
                        'grid place-items-center size-8 md:size-10',
                        'rounded-xl bg-secondary',
                        'animate-pulse',
                    )}
                />
                <div
                    className={cn(
                        'grid place-items-center size-8 md:size-10',
                        'rounded-xl bg-secondary',
                        'animate-pulse',
                    )}
                />
            </div>
        </div>
    );
};

export default HeaderSkeleton;
