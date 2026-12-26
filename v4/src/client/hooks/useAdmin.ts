'use client';
import { create } from 'zustand';
import requestJSON from '../lib/requestJSON';

interface AdminState {
    isLogin: boolean;
    loading: boolean;
}

export const useAdmin = create<AdminState>()(() => ({
    isLogin: false,
    loading: false,
}));

export async function logout() {
    useAdmin.setState({ loading: true });
    try {
        await requestJSON<{ success: true }>('/api/logout', { method: 'POST' });
        useAdmin.setState({ isLogin: false });
    } finally {
        useAdmin.setState({ loading: false });
    }
}

export async function attemptLogin(password: string): Promise<boolean> {
    useAdmin.setState({ loading: true });
    try {
        const result = await requestLogin(password);
        useAdmin.setState({ isLogin: result });
        return result;
    } finally {
        useAdmin.setState({ loading: false });
    }
}

async function requestLogin(password: string) {
    const isLocalDevelopment =
        process.env.NODE_ENV !== 'production' &&
        ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);
    if (window.location.protocol !== 'https:' && !isLocalDevelopment) {
        throw new Error('비밀번호 보호를 위해 HTTPS 연결에서만 로그인할 수 있습니다.');
    }

    return requestJSON<boolean>('/api/login', {
        method: 'POST',
        body: JSON.stringify({ password }),
    });
}
