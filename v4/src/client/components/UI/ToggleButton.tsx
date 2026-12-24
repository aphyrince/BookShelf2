import { PropsWithChildren } from 'react';
import cn from '../../lib/cn';

const types = {
    succuss: 'bg-success hover:bg-success',
    warning: 'bg-warning hover:bg-warning',
    danger: 'bg-danger hover:bg-danger',
    info: 'bg-info hover:bg-info',
};

const activeTypes = {
    succuss: 'active:bg-success',
    warning: 'active:bg-warning',
    danger: 'active:bg-danger',
    info: 'active:bg-info',
};

interface Props {
    active: boolean;
    onPress: () => void;
    type: 'succuss' | 'warning' | 'danger' | 'info';
}

const ToggleButton = ({ active, onPress, type, children }: Props & PropsWithChildren) => {
    return (
        <button
            type='button'
            className={cn(
                'grid place-items-center size-8 md:size-10 z-100',
                'rounded-xl bg-secondary',
                'text-primary-foreground cursor-pointer ',
                'transition-all duration-50 ease-linear',
                'inset-shadow-[0_-2px_6px] inset-shadow-background ',
                'shadow-sm shadow-foreground/50',
                'hover:bg-primary',
                'active:scale-95',
                'active:translate-y-0.5',
                'active:inset-shadow-sm',
                activeTypes[type],
                'active:shadow-none',
                'active:inset-shadow-black/50',
                active &&
                    'scale-95 translate-y-0.5 inset-shadow-sm shadow-none inset-shadow-black/50 cursor-auto',
                active && types[type],
            )}
            onClick={onPress}
        >
            {children}
        </button>
    );
};

export default ToggleButton;
