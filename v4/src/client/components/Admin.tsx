import { useState } from 'react';
import ToggleButton from './UI/ToggleButton';
import { ShieldCheck } from 'lucide-react';

const AdminCtrl = () => {
    const [adminState, setAdminState] = useState(false);
    const [password, setPassword] = useState('');

    const handleAdminClick = () => {};

    return (
        <ToggleButton active={adminState} type='danger' onPress={handleAdminClick}>
            <ShieldCheck className='size-5 md:size-6' />
        </ToggleButton>
    );
};

export default AdminCtrl;
