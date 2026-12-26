'use client';
import requestJSON from '../lib/requestJSON';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';

const sessionKey = ['admin', 'session'] as const;

export default function useAdmin() {
    const queryClient = useQueryClient();

    const { data: isLogin = false, isPending: isChecking } = useQuery({
        queryKey: sessionKey,
        queryFn: () => requestJSON<boolean>('/api/session'),
        staleTime: Infinity,
    });

    const loginMutation = useMutation({
        mutationFn: requestLogin,
        onSuccess: (result) => queryClient.setQueryData(sessionKey, result),
    });

    const logoutMutation = useMutation({
        mutationFn: () => requestJSON<{ success: true }>('/api/logout', { method: 'POST' }),
        onSuccess: () => queryClient.setQueryData(sessionKey, false),
    });

    return {
        isLogin,
        isChecking,
        login: loginMutation.mutate,
        logout: logoutMutation.mutate,
        loading: loginMutation.isPending || logoutMutation.isPending,
        loginError: loginMutation.error,
    };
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

// use :

// const { isLogin, login, logout, loading, loginError } = useAdmin();
// login(password, { onSuccess: () => setPassword('') });
// logout();
