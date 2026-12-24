interface IBook {
    title: string;
    author?: string;
    category?: string;
    readAt?: Date[];
    comment?: string;
}

interface ITag {
    name: string;
    color: string;
    bg: string;
    darkColor: string;
    darkBg: string;
}

type BookDTO = IBook & {
    _id: string;
    __v: number;
};

type TagDTO = ITag & {
    _id: string;
    __v: number;
};
