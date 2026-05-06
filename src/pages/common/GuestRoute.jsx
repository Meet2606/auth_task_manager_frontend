import { Navigate, Outlet } from 'react-router-dom';

const GuestRoute = () => {
    const isLogin = sessionStorage.getItem('AisLogin');

    if (isLogin) return <Navigate to="/tasks" replace />;

    return <Outlet />;
};

export default GuestRoute;
