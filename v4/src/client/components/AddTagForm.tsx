import { useState } from 'react';
import useTag from '../hooks/useTag';
import getErrorMessage from '../lib/getErrorMessage';
import FormPanel from './UI/FormPanel';

interface Props {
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

const AddTagForm = ({ onClose }: Props) => {
    const { tags, addTag, loading, addError } = useTag();
    const [name, setName] = useState('');
    const [colors, setColors] = useState(initialColors);

    const isDuplicate = tags?.some((tag) => tag.name === name.trim()) ?? false;

    const handleSubmit = () => {
        if (isDuplicate) return;

        addTag({ name: name.trim(), ...colors }, { onSuccess: onClose });
    };

    return (
        <FormPanel
            onSubmit={handleSubmit}
            onClose={onClose}
            loading={loading}
            errorMessage={
                isDuplicate ? '이미 있는 카테고리입니다.' : addError && getErrorMessage(addError)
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

export default AddTagForm;
