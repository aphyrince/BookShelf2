import 'server-only';
import Book from '../db/model.Book';
import { bookInputSchema, bookUpdateSchema } from '../schemas/book.schema';
import { documentIdSchema, objectIdSchema } from '../schemas/common.schema';

export async function getBooks() {
    return await Book.find().lean();
}

export async function getBookById(id: string) {
    return await Book.findById(objectIdSchema.parse(id)).lean();
}

export async function createBook(newBook: IBook) {
    const book = new Book(bookInputSchema.parse(newBook));

    return await book.save();
}

export async function updateBook(bookDTO: BookDTO) {
    const { _id, ...updatedBookData } = bookUpdateSchema.parse(bookDTO);

    // PUT은 책 전체를 교체하므로, 요청에 없는 선택 항목은 DB에서도 지웁니다.
    const omittedFields = Object.keys(bookInputSchema.shape).filter(
        (key) => updatedBookData[key as keyof IBook] === undefined,
    );

    return await Book.findByIdAndUpdate(
        _id,
        {
            $set: updatedBookData,
            $unset: Object.fromEntries(omittedFields.map((key) => [key, 1])),
        },
        {
            returnDocument: 'after',
            runValidators: true,
        },
    );
}

export async function deleteBook(bookDTO: BookDTO) {
    const { _id } = documentIdSchema.parse(bookDTO);

    return await Book.findByIdAndDelete(_id);
}
