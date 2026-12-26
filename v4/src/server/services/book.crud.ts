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

    return await Book.findByIdAndUpdate(_id, updatedBookData, {
        returnDocument: 'after',
        runValidators: true,
    });
}

export async function deleteBook(bookDTO: BookDTO) {
    const { _id } = documentIdSchema.parse(bookDTO);

    return await Book.findByIdAndDelete(_id);
}
