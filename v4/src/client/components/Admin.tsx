import ToggleButton from './UI/ToggleButton';
import { LoaderCircle, ShieldCheck } from 'lucide-react';
import useAdmin from '../hooks/useAdmin';
import { useEffect } from 'react';

const Admin = () => {
    const { isLogin, login, loading, logout, loginError } = useAdmin();

    const handleAdminClick = () => {
        if (isLogin) {
            logout();
            return;
        }

        const password = prompt('관리자 로그인');

        if (password !== null) {
            login(password);
        }
    };

    useEffect(() => {
        if (loginError) {
            alert('비밀번호가 다릅니다');
        }
    }, [loginError]);

    return (
        <ToggleButton active={isLogin} type='danger' onPress={handleAdminClick}>
            {loading ? (
                <LoaderCircle className='size-5 md:size-6 animate-spin' />
            ) : (
                <ShieldCheck className='size-5 md:size-6' />
            )}
        </ToggleButton>
    );
};

export default Admin;
