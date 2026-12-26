import { useState } from 'react';
import useTag from '../hooks/useTag';
import cn from '../lib/cn';
import TagBadge from './TagBadge';
import TagForm from './TagForm';

interface Props {
    onClose: () => void;
}

const TagPanel = ({ onClose }: Props) => {
    const { tags } = useTag();
    const [selectedTag, setSelectedTag] = useState<TagDTO | null>(null);
    // 저장한 뒤 값을 바꿔 폼을 처음 상태로 되돌립니다.
    const [formVersion, setFormVersion] = useState(0);

    const handleSaved = () => {
        setSelectedTag(null);
        setFormVersion((prev) => prev + 1);
    };

    return (
        <div>
            {tags && tags.length > 0 && (
                <div className='flex flex-wrap items-center gap-2 px-2 md:px-4 pt-2 md:pt-4'>
                    <p className='w-full text-xs text-foreground-secondary'>
                        수정하거나 삭제할 카테고리를 선택하세요.
                    </p>
                    {tags.map((tag) => {
                        const isSelected = tag._id === selectedTag?._id;

                        return (
                            <button
                                key={tag._id}
                                type='button'
                                aria-pressed={isSelected}
                                className={cn(
                                    'max-w-40 rounded-xl cursor-pointer outline-2 outline-transparent',
                                    'hover:outline-border',
                                    isSelected && 'outline-info hover:outline-info',
                                )}
                                onClick={() => setSelectedTag(isSelected ? null : tag)}
                            >
                                <TagBadge tag={tag} />
                            </button>
                        );
                    })}
                </div>
            )}
            <TagForm
                key={`${selectedTag?._id ?? 'new'}-${formVersion}`}
                tag={selectedTag ?? undefined}
                onSaved={handleSaved}
                onClose={selectedTag ? () => setSelectedTag(null) : onClose}
            />
        </div>
    );
};

export default TagPanel;
