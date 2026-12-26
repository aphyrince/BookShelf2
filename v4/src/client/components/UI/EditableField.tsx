import { KeyboardEvent, PropsWithChildren, useRef, useState } from 'react';
import cn from '../../lib/cn';

interface Props {
    label: string;
    value?: string;
    type?: 'text' | 'date';
    required?: boolean;
    // 전달하면 input 대신 select로 수정합니다.
    options?: { value: string; label: string }[];
    // 없으면 더블 클릭해도 수정할 수 없습니다.
    onSave?: (value: string) => void;
    className?: string;
    inputClassName?: string;
}

// 더블 클릭하면 입력창으로 바뀝니다. Enter나 포커스 이동으로 저장하고 Esc로 취소합니다.
const EditableField = ({
    label,
    value = '',
    type = 'text',
    required,
    options,
    onSave,
    className,
    inputClassName,
    children,
}: Props & PropsWithChildren) => {
    const [editing, setEditing] = useState(false);
    // Enter나 Esc로 닫힐 때 blur가 뒤따라 와도 한 번만 처리합니다.
    const finished = useRef(false);

    const startEditing = () => {
        if (!onSave) return;
        finished.current = false;
        setEditing(true);
    };

    const finish = (nextValue: string | null) => {
        if (finished.current) return;
        finished.current = true;
        setEditing(false);

        const trimmed = nextValue?.trim();
        if (trimmed === undefined || trimmed === value || (required && !trimmed)) return;

        onSave?.(trimmed);
    };

    const save = (field: HTMLInputElement | HTMLSelectElement) => {
        // 날짜를 일부만 입력하면 값이 비어 보이므로, 기존 날짜가 지워지지 않게 취소합니다.
        finish(field.validity.badInput ? null : field.value);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement | HTMLSelectElement>) => {
        // 한글을 조합하는 중의 Enter와 Esc는 입력기가 처리합니다.
        if (e.nativeEvent.isComposing) return;
        if (e.key === 'Enter') save(e.currentTarget);
        if (e.key === 'Escape') finish(null);
    };

    const fieldClassName = cn(
        'w-full h-8 px-2 rounded-lg border border-info outline-none',
        'bg-surface text-foreground text-base md:text-sm dark:scheme-dark',
        inputClassName,
    );

    return (
        <div
            className={cn('relative', onSave && !editing && 'cursor-text', className)}
            onDoubleClick={editing ? undefined : startEditing}
        >
            {editing && onSave ? (
                options ? (
                    <select
                        autoFocus
                        aria-label={label}
                        className={fieldClassName}
                        defaultValue={value}
                        onChange={(e) => save(e.currentTarget)}
                        onBlur={() => finish(null)}
                        onKeyDown={handleKeyDown}
                    >
                        <option value=''>선택 안 함</option>
                        {options.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                ) : (
                    <input
                        autoFocus
                        aria-label={label}
                        type={type}
                        autoComplete='off'
                        className={fieldClassName}
                        defaultValue={value}
                        onBlur={(e) => save(e.currentTarget)}
                        onKeyDown={handleKeyDown}
                    />
                )
            ) : (
                children
            )}
        </div>
    );
};

export default EditableField;
