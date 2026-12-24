'use client';
import { Moon, ShieldUser, Sun } from 'lucide-react';
import { useState } from 'react';
import cn from '../lib/cn';
import { useTheme } from 'next-themes';
import HeaderSkeleton from './HeaderSkeleton';

const Header = () => {
    const [isAdminMode, setIsAdminMode] = useState(false);
    const { theme, setTheme } = useTheme();

    if (!theme) {
        return <HeaderSkeleton />;
    }

    return (
        <div className='flex w-full items-center md:py-2'>
            <h1 className='flex-1 text-foreground text-xl md:text-3xl font-serif'>안정호의 책장</h1>
            <div className='flex gap-1 items-center md:gap-2'>
                <button
                    type='button'
                    className={cn(
                        'grid place-items-center size-8 md:size-10',
                        'rounded-xl bg-secondary',
                        'text-primary-foreground cursor-pointer ',
                        'transition-all duration-50 ease-in-out',
                        'inset-shadow-[0_-2px_6px] inset-shadow-background ',
                        'shadow-sm shadow-foreground/50',
                        'hover:bg-primary',
                        'active:scale-95',
                        'active:translate-y-0.5',
                        'active:inset-shadow-sm',
                        'active:bg-danger',
                        isAdminMode &&
                            'scale-95 translate-y-0.5 inset-shadow-sm bg-danger hover:bg-danger shadow-none inset-shadow-black/50',
                    )}
                    onClick={() => setIsAdminMode((prev) => !prev)}
                >
                    <ShieldUser />
                </button>
                <button
                    type='button'
                    className={cn(
                        'grid place-items-center size-8 md:size-10',
                        'rounded-xl bg-secondary',
                        'text-primary-foreground cursor-pointer',
                        'transition-all duration-50 ease-in-out',
                        'shadow-sm shadow-foreground/50',
                        'inset-shadow-[0_-2px_6px] inset-shadow-background',
                        'hover:bg-primary',
                        'active:scale-95',
                        'active:translate-y-0.5',
                        'active:inset-shadow-sm',
                        'active:bg-warning',
                        theme === 'light' &&
                            'scale-95 translate-y-0.5 inset-shadow-sm bg-warning hover:bg-warning cursor-auto shadow-none inset-shadow-black/50',
                    )}
                    onClick={() => setTheme('light')}
                >
                    <Sun />
                </button>
                {theme && (
                    <button
                        type='button'
                        className={cn(
                            'grid place-items-center size-8 md:size-10',
                            'rounded-xl bg-secondary',
                            'text-primary-foreground cursor-pointer',
                            'transition-all duration-50 ease-in-out',
                            'shadow-sm shadow-foreground/50',
                            'inset-shadow-[0_-2px_6px] inset-shadow-background',
                            'hover:bg-primary',
                            'active:scale-95',
                            'active:translate-y-0.5',
                            'active:inset-shadow-sm',
                            'active:bg-warning',
                            theme === 'dark' &&
                                'scale-95 translate-y-0.5 inset-shadow-sm bg-warning hover:bg-warning cursor-auto shadow-none inset-shadow-black/50',
                        )}
                        onClick={() => setTheme('dark')}
                    >
                        <Moon />
                    </button>
                )}
            </div>
        </div>
    );
};

export default Header;
