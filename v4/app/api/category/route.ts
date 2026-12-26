import connectDB from '@/src/server/db/config';
import toErrorResponse from '@/src/server/lib/toErrorResponse';
import { requireAdmin } from '@/src/server/services/admin';
import { createTag, deleteTag, getTags, updateTag } from '@/src/server/services/tag.crud';

export async function GET() {
    try {
        await connectDB();

        const tags = await getTags();

        return Response.json(tags);
    } catch (error) {
        return toErrorResponse(error, '태그 목록을 불러오지 못했습니다.');
    }
}

export async function POST(request: Request) {
    try {
        const unauthorized = requireAdmin(request);
        if (unauthorized) return unauthorized;

        await connectDB();

        const tag = await createTag(await request.json());

        return Response.json(tag, { status: 201 });
    } catch (error) {
        return toErrorResponse(error, '태그를 추가하지 못했습니다.');
    }
}

export async function PUT(request: Request) {
    try {
        const unauthorized = requireAdmin(request);
        if (unauthorized) return unauthorized;

        await connectDB();

        const tag = await updateTag(await request.json());

        if (!tag) {
            return Response.json({ error: '태그를 찾을 수 없습니다.' }, { status: 404 });
        }

        return Response.json(tag);
    } catch (error) {
        return toErrorResponse(error, '태그를 수정하지 못했습니다.');
    }
}

export async function DELETE(request: Request) {
    try {
        const unauthorized = requireAdmin(request);
        if (unauthorized) return unauthorized;

        await connectDB();

        const tag = await deleteTag(await request.json());

        if (!tag) {
            return Response.json({ error: '태그를 찾을 수 없습니다.' }, { status: 404 });
        }

        return Response.json(tag);
    } catch (error) {
        return toErrorResponse(error, '태그를 삭제하지 못했습니다.');
    }
}
