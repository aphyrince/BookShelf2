import { requireAdmin } from '@/src/server/services/admin';

export async function GET(request: Request) {
    return Response.json(requireAdmin(request) === null);
}
