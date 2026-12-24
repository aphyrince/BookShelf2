import { useState } from 'react';
import ToggleButton from './UI/ToggleButton';
import { LoaderCircle, Lock, LogIn, ShieldCheck, X } from 'lucide-react';
import cn from '../lib/cn';

type AdminState = 'user' | 'password' | 'loading' | 'admin';

const AdminCtrl = () => {
    const [adminState, setAdminState] = useState<AdminState>('admin');
    const [password, setPassword] = useState('');

    const handleAdminClick = () => {
        if (adminState === 'user') {
            setAdminState('password');
        }
        if (adminState === 'password') {
            setAdminState('loading');
            setPassword('');
        }
        if (adminState === 'admin') {
            setAdminState('user');
        }
    };

    return (
        <div className='flex gap-2'>
            <div className='w-30 h-10 p-1 pr-0 overflow-hidden'>
                <div
                    className={cn(
                        'flex gap-1 items-center',
                        'border border-border',
                        'h-full bg-surface rounded-md',
                        'transition-transform duration-300',
                        adminState !== 'password' && 'translate-x-[110%]',
                    )}
                >
                    <button
                        className='size-6 bg-foreground rounded-md grid place-items-center shrink-0 cursor-pointer'
                        onClick={() => {
                            setAdminState('user');
                            setPassword('');
                        }}
                    >
                        <X className='size-5 text-background' />
                    </button>
                    <input
                        className='w-20 h-full border-b border-transparent transition-colors duration-300 focus-visible:outline-none focus-visible:border-info text-sm'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder='password'
                    />
                </div>
            </div>
            <ToggleButton active={adminState === 'admin'} type='danger' onPress={handleAdminClick}>
                {adminState === 'user' && <Lock className='size-5 md:size-6' />}
                {adminState === 'password' && <LogIn className='size-5 md:size-6' />}
                {adminState === 'loading' && (
                    <LoaderCircle className='size-5 md:size-6 animate-spin' />
                )}
                {adminState === 'admin' && <ShieldCheck className='size-5 md:size-6' />}
            </ToggleButton>
        </div>
    );
};

export default AdminCtrl;
