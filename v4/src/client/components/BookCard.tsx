import { useState } from 'react';
import cn from '../lib/cn';
import { EllipsisVertical } from 'lucide-react';
import TagBadge from './TagBadge';
import EditableField from './UI/EditableField';

interface Props {
    idx: number;
    item: BookDTO;
    tags?: TagDTO[];
    // onUpdate와 onDelete는 관리자일 때만 전달됩니다. 없으면 수정과 메뉴를 막습니다.
    onUpdate?: (changes: Partial<IBook>) => void;
    onDelete?: () => void;
    disabled?: boolean;
}

// 날짜는 UTC 자정으로 저장되므로, 시간대에 따라 하루가 밀리지 않도록 UTC 기준으로 표시합니다.
const toDateString = (date: Date) => date.toISOString().slice(0, 10);

const sortDates = (dates: Date[] = []) => dates.toSorted((a, b) => a.getTime() - b.getTime());

const BookCard = ({ idx, item, tags, onUpdate, onDelete, disabled }: Props) => {
    const [menuOpen, setMenuOpen] = useState(false);

    const tag = tags?.find((tag) => tag._id === item.tag);
    const readAt = sortDates(item.readAt);
    const latestReadAt = readAt.length > 0 ? toDateString(readAt[readAt.length - 1]) : '';

    // 가장 최근 날짜만 바꾸고, 이전에 읽은 기록은 그대로 둡니다.
    const handleReadAtSave = (value: string) => {
        const previousDates = readAt.slice(0, -1);
        onUpdate?.({ readAt: value ? [...previousDates, new Date(value)] : previousDates });
    };

    const emptyText = onUpdate ? '-' : '';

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
                <EditableField
                    label='제목'
                    inputClassName='relative z-5 min-w-48'
                    value={item.title}
                    required
                    onSave={onUpdate && ((title) => onUpdate({ title }))}
                >
                    <p className='truncate text-foreground font-semibold' title={item.title}>
                        {item.title}
                    </p>
                </EditableField>
                <EditableField
                    label='저자'
                    inputClassName='relative z-5 min-w-48'
                    value={item.author}
                    onSave={onUpdate && ((author) => onUpdate({ author: author || undefined }))}
                >
                    <p className='truncate text-foreground-secondary text-xs'>
                        {item.author || emptyText}
                    </p>
                </EditableField>
            </div>
            <EditableField
                label='카테고리'
                className='w-14 md:w-20'
                inputClassName='absolute right-0 top-1/2 -translate-y-1/2 z-5 w-32'
                value={item.tag}
                options={tags?.map(({ _id, name }) => ({ value: _id, label: name })) ?? []}
                onSave={onUpdate && ((tag) => onUpdate({ tag: tag || undefined }))}
            >
                {tag ? (
                    <TagBadge tag={tag} />
                ) : (
                    <p className='text-center text-foreground-secondary'>{emptyText}</p>
                )}
            </EditableField>
            <EditableField
                label='읽은 날짜'
                type='date'
                className='w-14 md:w-20'
                inputClassName='absolute right-0 top-1/2 -translate-y-1/2 z-5 w-36'
                value={latestReadAt}
                onSave={onUpdate && handleReadAtSave}
            >
                <p className='text-center text-xs md:text-sm text-foreground-secondary'>
                    {latestReadAt.slice(2) || '-'}
                </p>
            </EditableField>
            {/* 날짜를 기록하지 않은 책도 한 번은 읽은 것으로 봅니다. */}
            <p className='w-8! md:w-20! text-center'>{item.readAt?.length || 1}</p>
            <EditableField
                label='코멘트'
                className='w-20 not-md:hidden'
                inputClassName='absolute right-0 top-1/2 -translate-y-1/2 z-5 w-72'
                value={item.comment}
                onSave={onUpdate && ((comment) => onUpdate({ comment: comment || undefined }))}
            >
                <p className='truncate text-sm text-foreground-secondary' title={item.comment}>
                    {item.comment || emptyText}
                </p>
            </EditableField>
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
