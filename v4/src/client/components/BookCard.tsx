import { useState } from 'react';
import cn from '../lib/cn';
import { EllipsisVertical } from 'lucide-react';
import TagBadge from './TagBadge';

interface Props {
    idx: number;
    item: BookDTO;
    tag?: TagDTO;
    // 관리자일 때만 전달됩니다. 없으면 메뉴를 표시하지 않습니다.
    onDelete?: () => void;
    disabled?: boolean;
}

// 날짜는 UTC 자정으로 저장되므로, 시간대에 따라 하루가 밀리지 않도록 UTC 기준으로 표시합니다.
function getLatestReadAt(readAt: Date[] = []) {
    if (readAt.length === 0) return '-';

    const latest = Math.max(...readAt.map((date) => date.getTime()));

    return new Date(latest).toISOString().slice(2, 10);
}

const BookCard = ({ idx, item, tag, onDelete, disabled }: Props) => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <li
            className={cn(
                'flex items-center gap-2 md:gap-4 py-1 px-2 md:py-2 md:px-4 border-b border-border',
                '[&>p]:w-14 md:[&>p]:w-20 [&>p]:text-foreground-secondary [&>p]:text-xs md:[&>p]:text-sm',
            )}
        >
            <span className='w-6 text-center text-xs md:text-sm text-foreground-secondary'>
                {idx}
            </span>
            <div className='flex-1 min-w-0'>
                <p className='truncate text-foreground font-semibold' title={item.title}>
                    {item.title}
                </p>
                <p className='truncate text-foreground-secondary text-xs'>{item.author}</p>
            </div>
            <div className='w-14 md:w-20'>{tag && <TagBadge tag={tag} />}</div>
            <p className='text-center'>{getLatestReadAt(item.readAt)}</p>
            {/* 날짜를 기록하지 않은 책도 한 번은 읽은 것으로 봅니다. */}
            <p className='w-8! md:w-20! text-center'>{item.readAt?.length || 1}</p>
            <p className='truncate not-md:hidden' title={item.comment}>
                {item.comment}
            </p>
            <div
                className='relative grid place-items-center w-4'
                onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) setMenuOpen(false);
                }}
                onKeyDown={(e) => {
                    if (e.key === 'Escape') setMenuOpen(false);
                }}
            >
                {onDelete && (
                    <>
                        <button
                            type='button'
                            aria-label={`${item.title} 메뉴`}
                            aria-expanded={menuOpen}
                            className='py-2 transition-all duration-200 cursor-pointer hover:scale-150 group'
                            onClick={() => setMenuOpen((prev) => !prev)}
                        >
                            <EllipsisVertical className='text-foreground-secondary size-4 group-hover:text-info' />
                        </button>
                        {menuOpen && (
                            <button
                                type='button'
                                disabled={disabled}
                                className={cn(
                                    'absolute right-full top-1/2 -translate-y-1/2 mr-1 px-4 py-2',
                                    'rounded-xl border border-border bg-surface shadow-lg',
                                    'whitespace-nowrap text-sm text-danger cursor-pointer',
                                    'hover:bg-background disabled:opacity-50',
                                )}
                                onClick={() => {
                                    setMenuOpen(false);
                                    onDelete();
                                }}
                            >
                                삭제
                            </button>
                        )}
                    </>
                )}
            </div>
        </li>
    );
};

export default BookCard;
