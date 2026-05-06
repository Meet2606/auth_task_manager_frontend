import { Link } from 'react-router-dom';
import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { register as registerApi } from '../../api/apiHandler';
import { loginStoreData } from '../common/RedirectPathMange';
import { TOAST_ERROR } from '../../api/commonService';
import { VITE_APP_SUCCESS } from '../../app.config';
import Navbar from '../../components/Navbar';

const Register = () => {
    const validationSchema = Yup.object().shape({
        name: Yup.string().required('Name is required').min(2, 'Name must be at least 2 characters'),
        email: Yup.string().required('Email is required').email('Enter a valid email address'),
        password: Yup.string().required('Password is required').min(6, 'Password must be at least 6 characters'),
    });

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: yupResolver(validationSchema) });

    const onSubmit = async (data) => {
        try {
            const res = await registerApi(data);
            if (res.code == VITE_APP_SUCCESS) {
                loginStoreData(res.data);
            } else {
                TOAST_ERROR(res.message);
            }
        } catch {
            TOAST_ERROR('Registration failed. Please try again.');
        }
    };

    return (
        <>
            <Navbar />
            <div className="page-wrapper">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-5 col-lg-4">
                            <div className="card auth-card">
                                <div className="card-body">
                                    <h4 className="auth-title">Create Account</h4>
                                    <p className="text-center text-muted mb-4">Get started with TaskFlow</p>
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        <div className="mb-3">
                                            <label className="form-label">Full Name</label>
                                            <input
                                                className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                                                {...register('name')}
                                                placeholder="John Doe"
                                                id="input-register-name"
                                            />
                                            <div className="invalid-feedback">{errors.name?.message}</div>
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label">Email Address</label>
                                            <input
                                                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                                {...register('email')}
                                                type="email"
                                                placeholder="you@example.com"
                                                id="input-register-email"
                                            />
                                            <div className="invalid-feedback">{errors.email?.message}</div>
                                        </div>
                                        <div className="mb-4">
                                            <label className="form-label">Password</label>
                                            <input
                                                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                                                {...register('password')}
                                                type="password"
                                                placeholder="Min. 6 characters"
                                                id="input-register-password"
                                            />
                                            <div className="invalid-feedback">{errors.password?.message}</div>
                                        </div>
                                        <button className="btn btn-dark w-100" type="submit" disabled={isSubmitting} id="btn-register">
                                            {isSubmitting ? 'Creating Account...' : 'Create Account'}
                                        </button>
                                    </form>
                                    <p className="auth-footer">
                                        Already have an account? <Link to="/login">Sign in</Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Register;
