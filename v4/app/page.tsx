'use client';

import Content from '@/src/client/components/Content';
import Footer from '@/src/client/components/Footer';
import Header from '@/src/client/components/Header';
import cn from '@/src/client/lib/cn';
import { useTheme } from 'next-themes';

const Home = () => {
    const theme = useTheme();

    return (
        <div className={cn(theme.resolvedTheme === 'dark' && 'dark')}>
            <p className='text-polar'>현재 설정값 : {theme.theme}</p>
            <Header />
            <Content />
            <Footer />
        </div>
    );
};

export default Home;
