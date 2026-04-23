
import React, { useState } from 'react';
import { registerUser } from '../api/api';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await registerUser({ name, email, password });
            alert("Account ban gaya hai! Ab login karein.");
            navigate('/login'); // Account banne ke baad login page par bhej do
        } catch (err) {
            console.error(err);
            alert("Registration fail! Shayad ye email pehle se use ho rahi hai.");
        }
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100 p-4">
            <form onSubmit={handleRegister} className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-200">
                <div className="flex flex-col items-center mb-8">
                    <h1 className="text-3xl font-bold italic tracking-tighter text-[#131921]">
                        amazon<span className="text-[#febd69]">.pk</span>
                    </h1>
                    <p className="text-gray-500 font-medium">Create your account</p>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="text-sm font-bold text-gray-700 block mb-1">Your Name</label>
                        <input
                            type="text"
                            className="w-full p-3 border-2 border-gray-100 rounded-xl focus:border-orange-400 outline-none transition"
                            placeholder="First and last name"
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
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
                            placeholder="At least 6 characters"
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="w-full bg-[#febd69] hover:bg-[#f3a847] text-black font-bold py-3.5 rounded-xl transition shadow-md active:scale-95 mt-4">
                        Create your Amazon account
                    </button>
                </div>

                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-600">
                        Already have an account? <Link to="/login" className="text-blue-600 hover:underline">Sign in</Link>
                    </p>
                </div>
            </form>
        </div>
    );
};

export default Register;