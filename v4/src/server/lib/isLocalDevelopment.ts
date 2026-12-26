export default function isLocalDevelopment(requestUrl: URL) {
    return (
        process.env.NODE_ENV !== 'production' &&
        ['localhost', '127.0.0.1', '[::1]'].includes(requestUrl.hostname)
    );
}
