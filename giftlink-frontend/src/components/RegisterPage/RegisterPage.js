import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './RegisterPage.css';
import { urlConfig } from '../../config';
import { useAppContext } from '../../context/AuthContext';

function RegisterPage() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { setIsLoggedIn, setUserName } = useAppContext();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const response = await fetch(`${urlConfig.backendUrl}/api/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ firstName, lastName, email, password })
            });
            const data = await response.json();
            if (response.ok && data.authtoken) {
                sessionStorage.setItem('auth-token', data.authtoken);
                sessionStorage.setItem('name', firstName);
                sessionStorage.setItem('email', email);
                setUserName(firstName);
                setIsLoggedIn(true);
                navigate('/app');
            } else {
                setError(data.error || 'Registration failed');
            }
        } catch (e) {
            setError('Unable to connect to the server');
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-4">
                    <div className="register-card p-4 border rounded">
                        <h2 className="text-center mb-4 font-weight-bold">Register</h2>

                        <form onSubmit={handleRegister}>
                            <div className="form-group mb-3">
                                <label htmlFor="firstName">First Name</label>
                                <input id="firstName" type="text" className="form-control"
                                    value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
                            </div>

                            <div className="form-group mb-3">
                                <label htmlFor="lastName">Last Name</label>
                                <input id="lastName" type="text" className="form-control"
                                    value={lastName} onChange={(e) => setLastName(e.target.value)} required />
                            </div>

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

                            {error && <div className="alert alert-danger">{error}</div>}
                            <button type="submit" className="btn btn-primary w-100">
                                Register
                            </button>
                        </form>

                        <p className="mt-4 text-center">
                            Already a member? <Link to="/app/login">Login</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RegisterPage;
