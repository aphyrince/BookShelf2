import { PropsWithChildren, ReactNode, SubmitEvent } from 'react';
import { LoaderCircle } from 'lucide-react';
import cn from '../../lib/cn';

interface Props {
    // 앞뒤 공백을 없앤 입력값을 이름으로 꺼내는 함수를 넘겨줍니다.
    onSubmit: (getValue: (name: string) => string) => void;
    onClose: () => void;
    loading: boolean;
    errorMessage?: string | null;
    submitLabel?: string;
    // 취소 버튼 앞에 함께 보여줄 버튼입니다.
    actions?: ReactNode;
}

const FormPanel = ({
    onSubmit,
    onClose,
    loading,
    errorMessage,
    submitLabel = '추가',
    actions,
    children,
}: Props & PropsWithChildren) => {
    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        onSubmit((name) => String(formData.get(name) ?? '').trim());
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
                '[&_.field]:bg-surface [&_.field]:text-foreground',
                // iOS는 16px보다 작은 입력창에 포커스하면 화면을 확대합니다.
                '[&_.field]:text-base md:[&_.field]:text-sm',
                'dark:scheme-dark',
            )}
        >
            {children}
            <div className='col-span-full flex items-center justify-end gap-2'>
                <p role='alert' className='flex-1 text-danger text-xs md:text-sm'>
                    {errorMessage}
                </p>
                {actions}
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
                    {submitLabel}
                </button>
            </div>
        </form>
    );
};

export default FormPanel;
