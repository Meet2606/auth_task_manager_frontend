import { Navigate, Outlet } from 'react-router-dom';

const Protected = () => {
    const isLogin = sessionStorage.getItem('AisLogin');

    if (!isLogin) return <Navigate to="/login" />;

    return <Outlet />;
};

export default Protected;
