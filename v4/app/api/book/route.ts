import connectDB from '@/src/server/db/config';
import toErrorResponse from '@/src/server/lib/toErrorResponse';
import { requireAdmin } from '@/src/server/services/admin';
import { createBook, deleteBook, getBooks, updateBook } from '@/src/server/services/book.crud';

export async function GET() {
    try {
        await connectDB();

        const books = await getBooks();

        return Response.json(books);
    } catch (error) {
        return toErrorResponse(error, '책 목록을 불러오지 못했습니다.');
    }
}

export async function POST(request: Request) {
    try {
        const unauthorized = requireAdmin(request);
        if (unauthorized) return unauthorized;

        await connectDB();

        const book = await createBook(await request.json());

        return Response.json(book, { status: 201 });
    } catch (error) {
        return toErrorResponse(error, '책을 추가하지 못했습니다.');
    }
}

export async function PUT(request: Request) {
    try {
        const unauthorized = requireAdmin(request);
        if (unauthorized) return unauthorized;

        await connectDB();

        const book = await updateBook(await request.json());

        if (!book) {
            return Response.json({ error: '책을 찾을 수 없습니다.' }, { status: 404 });
        }

        return Response.json(book);
    } catch (error) {
        return toErrorResponse(error, '책을 수정하지 못했습니다.');
    }
}

export async function DELETE(request: Request) {
    try {
        const unauthorized = requireAdmin(request);
        if (unauthorized) return unauthorized;

        await connectDB();

        const book = await deleteBook(await request.json());

        if (!book) {
            return Response.json({ error: '책을 찾을 수 없습니다.' }, { status: 404 });
        }

        return Response.json(book);
    } catch (error) {
        return toErrorResponse(error, '책을 삭제하지 못했습니다.');
    }
}
