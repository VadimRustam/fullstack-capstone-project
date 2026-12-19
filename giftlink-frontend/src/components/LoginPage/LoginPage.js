import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './LoginPage.css';
import { urlConfig } from '../../config';
import { useAppContext } from '../../context/AuthContext';

function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [error, setError] = useState('');
    const navigate = useNavigate();
    const bearerToken = sessionStorage.getItem('auth-token');
    const { setIsLoggedIn, setUserName } = useAppContext();

    useEffect(() => {
        if (bearerToken) navigate('/app');
    }, [bearerToken, navigate]);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await fetch(`${urlConfig.backendUrl}/api/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': bearerToken ? `Bearer ${bearerToken}` : ''
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok && data.authtoken) {
                sessionStorage.setItem('auth-token', data.authtoken);
                sessionStorage.setItem('name', data.name);
                sessionStorage.setItem('email', data.email);
                setUserName(data.name);
                setIsLoggedIn(true);
                navigate('/app');
            } else {
                setPassword('');
                setError(data.error || 'Incorrect email or password');
            }
        } catch (e) {
            setError('Unable to connect to the server');
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-4">
                    <div className="login-card p-4 border rounded">
                        <h2 className="text-center mb-4 font-weight-bold">Login</h2>

                        <form onSubmit={handleLogin}>
                            <div className="form-group mb-3">
                                <label htmlFor="email">Email</label>
                                <input id="email" type="email" className="form-control"
                                    value={email} onChange={(e) => setEmail(e.target.value)} required />
                            </div>

                            <div className="form-group mb-3">
                                <label htmlFor="password">Password</label>
                                <input id="password" type="password" className="form-control"
                                    value={password} onChange={(e) => setPassword(e.target.value)} required />
                            </div>

                            {error && <div className="alert alert-danger" role="alert">{error}</div>}
                            <button type="submit" className="btn btn-primary w-100">
                                Login
                            </button>
                        </form>

                        <p className="mt-4 text-center">
                            New here? <Link to="/app/register">Register Here</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;
