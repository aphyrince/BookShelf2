import type { Metadata } from 'next';
import { Gowun_Batang, IBM_Plex_Mono, IBM_Plex_Sans_KR } from 'next/font/google';
import './globals.css';
import { Providers } from '@/src/client/providers';
import cn from '@/src/client/lib/cn';

// 한글 폰트는 수백 개의 조각 파일로 나뉘므로 preload를 끕니다. 브라우저가 필요한 조각만 받습니다.
// 본문
const sans = IBM_Plex_Sans_KR({
    weight: ['400', '500', '600'],
    preload: false,
    variable: '--font-plex-sans-kr',
});

// 페이지 제목과 책 제목
const serif = Gowun_Batang({
    weight: ['400', '700'],
    preload: false,
    variable: '--font-gowun-batang',
});

// 날짜와 숫자
const mono = IBM_Plex_Mono({
    weight: ['400', '500'],
    subsets: ['latin'],
    variable: '--font-plex-mono',
});

export const metadata: Metadata = {
    title: '안정호의 책장 v4',
    description: '안정호의 책장 v4',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html
            lang='ko'
            className={cn('h-full antialiased', sans.variable, serif.variable, mono.variable)}
            suppressHydrationWarning
        >
            <body className={cn('min-h-full flex flex-col')}>
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
