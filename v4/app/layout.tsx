import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/src/client/providers';
import cn from '@/src/client/lib/cn';

export const metadata: Metadata = {
    title: '안정호의 책장 v4',
    description: '안정호의 책장 v4',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang='ko' className='h-full antialiased' suppressHydrationWarning>
            <body className={cn('min-h-full flex flex-col')}>
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
