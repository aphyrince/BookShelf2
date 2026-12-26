import { SubmitEvent } from 'react';
import { Plus, X } from 'lucide-react';
import { getToday, toDateString } from '../lib/date';
import EditableField from './UI/EditableField';

interface Props {
    id: string;
    // 최신 날짜가 앞에 오도록 정렬된 목록입니다.
    dates: Date[];
    // 관리자일 때만 전달됩니다. 없으면 목록만 보여줍니다.
    actions?: {
        add: (value: string) => void;
        change: (index: number, value: string) => void;
        remove: (index: number) => void;
    };
}

const ReadAtList = ({ id, dates, actions }: Props) => {
    const handleAdd = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        actions?.add(String(new FormData(e.currentTarget).get('readAt')));
    };

    return (
        <div
            id={id}
            className='flex flex-col gap-2 mb-2 ml-7 md:ml-14 p-2 md:p-3 rounded-xl bg-background text-xs md:text-sm'
        >
            {dates.length > 0 ? (
                <ul aria-label='읽은 날짜 목록' className='flex flex-wrap gap-2'>
                    {dates.map((date, index) => {
                        const value = toDateString(date);

                        return (
                            <li
                                key={`${value}-${index}`}
                                className='flex items-center gap-1 px-2 py-1 rounded-lg bg-surface font-mono'
                            >
                                <EditableField
                                    label='읽은 날짜'
                                    type='date'
                                    required
                                    inputClassName='w-36'
                                    value={value}
                                    onSave={actions && ((next) => actions.change(index, next))}
                                >
                                    <time dateTime={value}>{value}</time>
                                </EditableField>
                                {actions && (
                                    <button
                                        type='button'
                                        aria-label={`${value} 삭제`}
                                        className='p-1 text-foreground-secondary cursor-pointer hover:text-danger'
                                        onClick={() => actions.remove(index)}
                                    >
                                        <X className='size-3.5' />
                                    </button>
                                )}
                            </li>
                        );
                    })}
                </ul>
            ) : (
                <p className='text-foreground-secondary'>기록된 날짜가 없습니다.</p>
            )}
            {actions && (
                <form onSubmit={handleAdd} className='flex items-center gap-2 dark:scheme-dark'>
                    <input
                        name='readAt'
                        type='date'
                        required
                        aria-label='추가할 날짜'
                        defaultValue={getToday()}
                        className='h-8 px-2 rounded-lg bg-surface text-foreground font-mono text-base md:text-sm'
                    />
                    <button
                        type='submit'
                        className='flex items-center gap-1 h-8 px-3 rounded-lg bg-primary text-primary-foreground cursor-pointer whitespace-nowrap'
                    >
                        <Plus className='size-3.5' />
                        날짜 추가
                    </button>
                </form>
            )}
        </div>
    );
};

export default ReadAtList;
