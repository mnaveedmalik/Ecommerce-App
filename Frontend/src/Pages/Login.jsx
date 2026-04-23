// import React, { useState } from 'react';
import React, { useState } from 'react';
// import { loginUser } from '../api/api'; // Jo humne api.js mein function banaya tha
import { loginUser } from '../api/api';
// import { useNavigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const data = await loginUser({ email, password });

            // Sab se zaroori kaam: Token ko localStorage mein save karna
            localStorage.setItem('token', data.token);

            alert("Sahi hai! Login ho gaya.");

            // Login ke baad Home page par bhej do
            navigate('/');
        } catch (err) {
            console.error(err);
            alert("Login fail! Email ya Password check karo.");
        }
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100 p-4">
            <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-200">
                <div className="flex flex-col items-center mb-8">
                    <h1 className="text-3xl font-bold italic tracking-tighter text-[#131921]">
                        amazon<span className="text-[#febd69]">.pk</span>
                    </h1>
                    <p className="text-gray-500 font-medium">Sign-In to your account</p>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="text-sm font-bold text-gray-700 block mb-1">Email address</label>
                        <input
                            type="email"
                            className="w-full p-3 border-2 border-gray-100 rounded-xl focus:border-orange-400 outline-none transition"
                            placeholder="example@test.com"
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="text-sm font-bold text-gray-700 block mb-1">Password</label>
                        <input
                            type="password"
                            className="w-full p-3 border-2 border-gray-100 rounded-xl focus:border-orange-400 outline-none transition"
                            placeholder="••••••••"
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="w-full bg-[#febd69] hover:bg-[#f3a847] text-black font-bold py-3.5 rounded-xl transition shadow-md active:scale-95 mt-4">
                        Continue
                    </button>
                </div>

                <p className="text-xs text-gray-500 mt-6 text-center">
                    By continuing, you agree to our Conditions of Use and Privacy Notice.
                </p>
            </form>
        </div>
    );
};

export default Login;