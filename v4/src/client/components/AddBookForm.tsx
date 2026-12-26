import useBook from '../hooks/useBook';
import useTag from '../hooks/useTag';
import { getToday } from '../lib/date';
import getErrorMessage from '../lib/getErrorMessage';
import FormPanel from './UI/FormPanel';

interface Props {
    onClose: () => void;
}

const AddBookForm = ({ onClose }: Props) => {
    const { addBook, loading, addError } = useBook();
    const { tags, isChecking: isTagLoading, loadError: tagError } = useTag();

    const handleSubmit = (getValue: (name: string) => string) => {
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
        <FormPanel
            onSubmit={handleSubmit}
            onClose={onClose}
            loading={loading}
            errorMessage={
                addError
                    ? getErrorMessage(addError)
                    : tagError && '카테고리를 불러오지 못했습니다.'
            }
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
                <input className='field' name='readAt' type='date' defaultValue={getToday()} />
            </label>
            <label className='col-span-2'>
                코멘트
                <input className='field' name='comment' autoComplete='off' />
            </label>
        </FormPanel>
    );
};

export default AddBookForm;
