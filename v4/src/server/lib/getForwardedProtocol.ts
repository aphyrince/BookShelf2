export default function getForwarededProtocol(request: Request) {
    return process.env.NODE_ENV === 'production'
        ? request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim()
        : undefined;
}
