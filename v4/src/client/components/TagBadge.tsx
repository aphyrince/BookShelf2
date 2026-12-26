import { CSSProperties } from 'react';

interface Props {
    tag: TagDTO;
}

const TagBadge = ({ tag }: Props) => {
    const style = {
        '--tag-color': tag.color,
        '--tag-bg': tag.bg,
        '--tag-dark-color': tag.darkColor,
        '--tag-dark-bg': tag.darkBg,
    } as CSSProperties;

    return (
        <span
            style={style}
            title={tag.name}
            className='block truncate px-1 md:px-2 py-1 rounded-xl text-center text-xs bg-(--tag-bg) text-(--tag-color) dark:bg-(--tag-dark-bg) dark:text-(--tag-dark-color)'
        >
            {tag.name}
        </span>
    );
};

export default TagBadge;
