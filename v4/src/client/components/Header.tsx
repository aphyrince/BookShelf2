'use client';
import { Moon, ShieldUser, Sun } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from 'next-themes';
import HeaderSkeleton from './HeaderSkeleton';
import ToggleButton from './UI/ToggleButton';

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
                <ToggleButton
                    active={isAdminMode}
                    type='danger'
                    onPress={() => setIsAdminMode((prev) => !prev)}
                >
                    <ShieldUser className='size-5 md:size-6' />
                </ToggleButton>
                <ToggleButton
                    active={theme === 'light'}
                    type='warning'
                    onPress={() => setTheme('light')}
                >
                    <Sun className='size-5 md:size-6' />
                </ToggleButton>
                <ToggleButton
                    active={theme === 'dark'}
                    type='warning'
                    onPress={() => setTheme('dark')}
                >
                    <Moon className='size-5 md:size-6' />
                </ToggleButton>
            </div>
        </div>
    );
};

export default Header;
