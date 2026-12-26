'use client';

import Content from '@/src/client/components/Content';
import Header from '@/src/client/components/Header';
import cn from '@/src/client/lib/cn';
import { useTheme } from 'next-themes';

const Home = () => {
    const theme = useTheme();

    return (
        <div
            className={cn(
                theme.resolvedTheme === 'dark' && 'dark',
                'bg-background w-full h-dvh p-3 md:p-8',
                'flex flex-col items-center',
            )}
        >
            {/* 화면이 좁으면 전체 폭을 쓰고, 넓으면 max-w-5xl(1024px)까지만 커집니다. */}
            <div className='flex flex-col gap-2 md:gap-4 w-full max-w-5xl min-h-0'>
                <Header />
                <Content />
            </div>
        </div>
    );
};

export default Home;
