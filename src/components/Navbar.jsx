import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
    const isLogin = sessionStorage.getItem("AisLogin");
    const name = sessionStorage.getItem("Aname");
    const navigate = useNavigate();

    const handleLogout = () => {
        import('../api/apiHandler').then(({ logout }) => {
            logout().catch(() => {});
        });
        sessionStorage.clear();
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg">
            <div className="container-fluid px-3 px-md-4">
                <Link className="navbar-brand" to="/">TaskFlow</Link>

                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
                    <span className="navbar-toggler-icon" />
                </button>

                <div className="collapse navbar-collapse" id="navMenu">
                    <ul className="navbar-nav me-auto">
                        {isLogin && (
                            <li className="nav-item">
                                <Link className="nav-link" to="/tasks">My Tasks</Link>
                            </li>
                        )}
                    </ul>

                    <ul className="navbar-nav ms-auto align-items-center" style={{ gap: '6px' }}>
                        {!isLogin ? (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/login">Login</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/register">Register</Link>
                                </li>
                            </>
                        ) : (
                            <>
                                <li className="nav-item">
                                    <span className="nav-user-name">{name}</span>
                                </li>
                                <li className="nav-item">
                                    <button className="btn-logout" onClick={handleLogout} id="btn-logout">
                                        Logout
                                    </button>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
