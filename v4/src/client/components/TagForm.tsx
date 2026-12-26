import { useState } from 'react';
import useBook from '../hooks/useBook';
import useTag from '../hooks/useTag';
import getErrorMessage from '../lib/getErrorMessage';
import FormPanel from './UI/FormPanel';

interface Props {
    // 있으면 해당 태그를 수정하고, 없으면 새로 추가합니다.
    tag?: TagDTO;
    onSaved: () => void;
    onClose: () => void;
}

const initialColors = {
    color: '#1f2937',
    bg: '#e5e7eb',
    darkColor: '#f9fafb',
    darkBg: '#374151',
};

const colorFields = [
    { name: 'color', label: '글자색' },
    { name: 'bg', label: '배경색' },
    { name: 'darkColor', label: '다크 모드 글자색' },
    { name: 'darkBg', label: '다크 모드 배경색' },
] as const;

const TagForm = ({ tag, onSaved, onClose }: Props) => {
    const { books } = useBook();
    const { tags, addTag, updateTag, deleteTag, loading, addError, updateError, deleteError } =
        useTag();
    const [name, setName] = useState(tag?.name ?? '');
    const [colors, setColors] = useState(() =>
        tag
            ? { color: tag.color, bg: tag.bg, darkColor: tag.darkColor, darkBg: tag.darkBg }
            : initialColors,
    );

    const isDuplicate =
        tags?.some(({ _id, name: otherName }) => _id !== tag?._id && otherName === name.trim()) ??
        false;
    const error = addError ?? updateError ?? deleteError;

    const handleSubmit = () => {
        if (isDuplicate) return;

        const newTag = { name: name.trim(), ...colors };

        if (tag) {
            updateTag({ id: tag._id, updatedTag: newTag }, { onSuccess: onSaved });
        } else {
            addTag(newTag, { onSuccess: onSaved });
        }
    };

    const handleDelete = () => {
        if (!tag) return;

        const bookCount = books?.filter((book) => book.tag === tag._id).length ?? 0;
        const notice = bookCount > 0 ? `\n책 ${bookCount}권의 카테고리가 해제됩니다.` : '';
        if (!confirm(`'${tag.name}' 카테고리를 삭제할까요?${notice}`)) return;

        deleteTag(tag._id, { onSuccess: onSaved });
    };

    return (
        <FormPanel
            onSubmit={handleSubmit}
            onClose={onClose}
            loading={loading}
            errorMessage={
                isDuplicate ? '이미 있는 카테고리입니다.' : error && getErrorMessage(error)
            }
            submitLabel={tag ? '저장' : '추가'}
            actions={
                tag && (
                    <button
                        type='button'
                        disabled={loading}
                        className='px-4 py-2 rounded-xl text-danger cursor-pointer hover:bg-surface disabled:opacity-50 disabled:cursor-not-allowed'
                        onClick={handleDelete}
                    >
                        삭제
                    </button>
                )
            }
        >
            <label className='col-span-2'>
                카테고리 이름 *
                <input
                    className='field'
                    name='name'
                    required
                    pattern='.*\S.*'
                    title='카테고리 이름을 입력해 주세요.'
                    autoComplete='off'
                    autoFocus
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </label>
            <div className='col-span-2 flex items-end gap-2 text-xs'>
                {[
                    { label: '라이트', color: colors.color, backgroundColor: colors.bg },
                    { label: '다크', color: colors.darkColor, backgroundColor: colors.darkBg },
                ].map(({ label, ...style }) => (
                    <div key={label} className='flex flex-col gap-1 min-w-0'>
                        <span className='text-foreground-secondary'>{label} 미리보기</span>
                        <div className='flex items-center h-10'>
                            <span className='truncate px-2 py-1 rounded-xl' style={style}>
                                {name.trim() || '카테고리'}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
            {colorFields.map((field) => (
                <label key={field.name}>
                    {field.label}
                    <input
                        className='field cursor-pointer'
                        name={field.name}
                        type='color'
                        value={colors[field.name]}
                        onChange={(e) =>
                            setColors((prev) => ({ ...prev, [field.name]: e.target.value }))
                        }
                    />
                </label>
            ))}
        </FormPanel>
    );
};

export default TagForm;
