import { SubmitEvent } from 'react';
import { LoaderCircle } from 'lucide-react';
import useBook from '../hooks/useBook';
import useTag from '../hooks/useTag';
import cn from '../lib/cn';
import getErrorMessage from '../lib/getErrorMessage';

interface Props {
    onClose: () => void;
}

const AddBookForm = ({ onClose }: Props) => {
    const { addBook, loading, addError } = useBook();
    const { tags, isChecking: isTagLoading, loadError: tagError } = useTag();

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const getValue = (name: string) => String(formData.get(name) ?? '').trim();
        const readAt = getValue('readAt');

        // 비워 둔 항목은 undefined로 두어 요청 본문에서 빠지게 합니다.
        addBook(
            {
                title: getValue('title'),
                author: getValue('author') || undefined,
                tag: getValue('tag') || undefined,
                readAt: readAt ? [new Date(readAt)] : undefined,
                comment: getValue('comment') || undefined,
            },
            { onSuccess: onClose },
        );
    };

    return (
        <form
            onSubmit={handleSubmit}
            className={cn(
                'grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 w-full p-2 md:p-4 my-1 md:my-2',
                'bg-background rounded-xl text-sm',
                '[&_label]:flex [&_label]:flex-col [&_label]:gap-1 [&_label]:min-w-0',
                '[&_label]:text-xs [&_label]:text-foreground-secondary',
                '[&_.field]:w-full [&_.field]:h-10 [&_.field]:px-2 md:[&_.field]:px-4 [&_.field]:rounded-xl',
                '[&_.field]:bg-surface [&_.field]:text-foreground [&_.field]:text-sm',
                'dark:scheme-dark',
            )}
        >
            <label className='col-span-2'>
                제목 *
                <input
                    className='field'
                    name='title'
                    required
                    pattern='.*\S.*'
                    title='제목을 입력해 주세요.'
                    autoComplete='off'
                    autoFocus
                />
            </label>
            <label className='col-span-2'>
                저자
                <input className='field' name='author' autoComplete='off' />
            </label>
            <label>
                카테고리
                <select className='field' name='tag' defaultValue='' disabled={!tags}>
                    <option value=''>{isTagLoading ? '불러오는 중...' : '선택 안 함'}</option>
                    {tags?.map((tag) => (
                        <option key={tag._id} value={tag._id}>
                            {tag.name}
                        </option>
                    ))}
                </select>
            </label>
            <label>
                읽은 날짜
                <input className='field' name='readAt' type='date' />
            </label>
            <label className='col-span-2'>
                코멘트
                <input className='field' name='comment' autoComplete='off' />
            </label>

            <div className='col-span-full flex items-center justify-end gap-2'>
                <p role='alert' className='flex-1 text-danger text-xs md:text-sm'>
                    {addError
                        ? getErrorMessage(addError)
                        : tagError && '카테고리를 불러오지 못했습니다.'}
                </p>
                <button
                    type='button'
                    className='px-4 py-2 rounded-xl text-foreground-secondary cursor-pointer hover:text-foreground'
                    onClick={onClose}
                >
                    취소
                </button>
                <button
                    type='submit'
                    disabled={loading}
                    className={cn(
                        'flex items-center gap-2 px-4 py-2 rounded-xl',
                        'bg-primary text-primary-foreground cursor-pointer',
                        'disabled:opacity-50 disabled:cursor-not-allowed',
                    )}
                >
                    {loading && <LoaderCircle className='size-4 animate-spin' />}
                    추가
                </button>
            </div>
        </form>
    );
};

export default AddBookForm;
