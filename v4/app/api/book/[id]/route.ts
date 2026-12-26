import connectDB from '@/src/server/db/config';
import toErrorResponse from '@/src/server/lib/toErrorResponse';
import { getBookById } from '@/src/server/services/book.crud';

type RouteIDContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteIDContext) {
    const { id } = await params;

    try {
        await connectDB();

        const book = await getBookById(id);

        if (!book) {
            return Response.json({ error: '책을 찾을 수 없습니다.' }, { status: 404 });
        }

        return Response.json(book);
    } catch (error) {
        return toErrorResponse(error, '책을 불러오지 못했습니다.');
    }
}
