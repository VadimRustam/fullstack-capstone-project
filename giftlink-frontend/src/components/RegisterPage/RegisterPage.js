import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './RegisterPage.css';

function RegisterPage() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleRegister = (e) => {
        e.preventDefault();
        console.log('Register button clicked');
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
