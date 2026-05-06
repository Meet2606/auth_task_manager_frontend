import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';

const NotFound = () => {
    return (
        <>
            <Navbar />
            <div className="page-wrapper">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-6 text-center" style={{ paddingTop: '4rem' }}>
                            <h1 style={{ fontSize: '5rem', fontWeight: 800, color: '#1a202c', lineHeight: 1 }}>404</h1>
                            <h4 className="mt-3 mb-3">Page Not Found</h4>
                            <p className="text-muted mb-4">
                                The page you are looking for does not exist or has been moved.
                            </p>
                            <Link to="/" className="btn btn-dark">
                                Back to Dashboard
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default NotFound;
