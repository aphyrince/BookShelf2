import { useId, useState } from 'react';
import cn from '../lib/cn';
import { bookGrid } from '../lib/bookGrid';
import { toDateString } from '../lib/date';
import { ChevronDown, EllipsisVertical } from 'lucide-react';
import ReadAtList from './ReadAtList';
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

const BookCard = ({ idx, item, tags, onUpdate, onDelete, disabled }: Props) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [datesOpen, setDatesOpen] = useState(false);
    const datesId = useId();

    const tag = tags?.find((tag) => tag._id === item.tag);
    // 최신 날짜가 맨 앞에 옵니다.
    const dates = (item.readAt ?? []).toSorted((a, b) => b.getTime() - a.getTime());
    const latestDate = dates.length > 0 ? toDateString(dates[0]) : '';
    const emptyText = onUpdate ? '-' : '';

    const hasDate = (value: string) => {
        const exists = dates.some((date) => toDateString(date) === value);
        if (exists) alert('이미 등록된 날짜입니다.');
        return exists;
    };

    const addDate = (value: string) => {
        if (hasDate(value)) return;
        onUpdate?.({ readAt: [...dates, new Date(value)] });
    };

    const changeDate = (index: number, value: string) => {
        if (hasDate(value)) return;
        onUpdate?.({ readAt: dates.with(index, new Date(value)) });
    };

    const removeDate = (index: number) => {
        onUpdate?.({ readAt: dates.toSpliced(index, 1) });
    };

    return (
        <li className='border-b border-border'>
            <div
                className={cn(
                    'grid grid-cols-[1.25rem_minmax(0,1fr)_1.25rem] gap-x-2 gap-y-1 items-center px-1 py-2',
                    'text-xs md:text-sm text-foreground-secondary',
                    bookGrid,
                )}
            >
                <span className='text-center font-mono text-[0.6875rem] md:text-xs'>{idx}</span>
                <div className='min-w-0'>
                    <EditableField
                        label='제목'
                        value={item.title}
                        required
                        onSave={onUpdate && ((title) => onUpdate({ title }))}
                    >
                        <p
                            className='truncate font-serif font-bold text-sm md:text-base text-foreground'
                            title={item.title}
                        >
                            {item.title}
                        </p>
                    </EditableField>
                    <EditableField
                        label='저자'
                        value={item.author}
                        onSave={onUpdate && ((author) => onUpdate({ author: author || undefined }))}
                    >
                        <p className='truncate text-[0.6875rem] md:text-xs'>
                            {item.author || emptyText}
                        </p>
                    </EditableField>
                </div>

                {/* 모바일에서는 제목 아래 한 줄로 모으고, 넓은 화면에서는 표의 각 열이 됩니다. */}
                <div className='col-start-2 col-span-2 row-start-2 flex items-center gap-3 min-w-0 md:contents'>
                    <EditableField
                        label='카테고리'
                        className='shrink-0 max-w-28 md:max-w-none md:min-w-0'
                        inputClassName='absolute left-0 md:left-auto md:right-0 top-1/2 -translate-y-1/2 z-5 w-36'
                        value={item.tag}
                        options={tags?.map(({ _id, name }) => ({ value: _id, label: name })) ?? []}
                        onSave={onUpdate && ((tag) => onUpdate({ tag: tag || undefined }))}
                    >
                        {tag ? (
                            <div className='flex justify-center'>
                                <TagBadge tag={tag} />
                            </div>
                        ) : (
                            <p className='text-center'>{emptyText}</p>
                        )}
                    </EditableField>
                    <div className='shrink-0 flex items-center md:justify-center gap-1'>
                        <EditableField
                            label='최근 읽은 날짜'
                            type='date'
                            required
                            inputClassName='absolute left-0 md:left-auto md:right-0 top-1/2 -translate-y-1/2 z-5 w-40 md:w-36'
                            value={latestDate}
                            onSave={
                                onUpdate &&
                                ((value) => (latestDate ? changeDate(0, value) : addDate(value)))
                            }
                        >
                            <p className='font-mono text-[0.6875rem] md:text-xs'>
                                {latestDate.slice(2) || '-'}
                            </p>
                        </EditableField>
                        {(onUpdate || dates.length > 0) && (
                            <button
                                type='button'
                                aria-label={`${item.title} 읽은 날짜 ${datesOpen ? '접기' : '펼치기'}`}
                                aria-expanded={datesOpen}
                                aria-controls={datesOpen ? datesId : undefined}
                                className='p-1 cursor-pointer hover:text-info'
                                onClick={() => setDatesOpen((prev) => !prev)}
                            >
                                <ChevronDown
                                    className={cn(
                                        'size-3.5 transition-transform duration-200',
                                        datesOpen && 'rotate-180',
                                    )}
                                />
                            </button>
                        )}
                    </div>
                    {/* 날짜를 기록하지 않은 책도 한 번은 읽은 것으로 봅니다. */}
                    <p className='shrink-0 text-center font-mono text-[0.6875rem] md:text-xs'>
                        {Math.max(dates.length, 1)}
                        <span className='md:hidden'>회</span>
                    </p>
                    <EditableField
                        label='코멘트'
                        className='flex-1 min-w-0'
                        inputClassName='absolute right-0 top-1/2 -translate-y-1/2 z-5 w-56 md:w-80'
                        value={item.comment}
                        onSave={
                            onUpdate && ((comment) => onUpdate({ comment: comment || undefined }))
                        }
                    >
                        <p
                            className='truncate text-[0.6875rem] md:text-xs lg:text-sm'
                            title={item.comment}
                        >
                            {item.comment || emptyText}
                        </p>
                    </EditableField>
                </div>

                <div
                    className='relative grid place-items-center col-start-3 row-start-1 md:col-auto md:row-auto'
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
                                <EllipsisVertical className='size-4 group-hover:text-info' />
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
            </div>

            {datesOpen && (
                <ReadAtList
                    id={datesId}
                    dates={dates}
                    actions={onUpdate && { add: addDate, change: changeDate, remove: removeDate }}
                />
            )}
        </li>
    );
};

export default BookCard;
