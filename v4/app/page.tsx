'use client';

import Content from '@/src/client/components/Content';
import Footer from '@/src/client/components/Footer';
import Header from '@/src/client/components/Header';
import cn from '@/src/client/lib/cn';
import { useTheme } from 'next-themes';

const Home = () => {
    const theme = useTheme();

    return (
        <div
            className={cn(
                theme.resolvedTheme === 'dark' && 'dark',
                'bg-background w-dvw h-dvh p-4 md:p-8 gap-2 md:gap-4',
                'flex flex-col items-center',
            )}
        >
            <Header />
            <Content />
            <Footer />
        </div>
    );
};

export default Home;
