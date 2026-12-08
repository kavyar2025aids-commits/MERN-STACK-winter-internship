import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'member' });
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const endpoint = isLogin ? '/auth/login' : '/auth/register';
            const res = await api.post(endpoint, formData);
            login(res.data);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="bg-white p-8 rounded-lg shadow-md w-96">
                <h2 className="text-2xl font-bold mb-6 text-center">{isLogin ? 'Login' : 'Register'}</h2>
                {error && <div className="bg-red-100 text-red-700 p-2 rounded mb-4 text-sm">{error}</div>}
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLogin && (
                        <input type="text" placeholder="Name" required className="w-full p-2 border rounded"
                            value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                    )}
                    <input type="email" placeholder="Email" required className="w-full p-2 border rounded"
                        value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                    <input type="password" placeholder="Password" required className="w-full p-2 border rounded"
                        value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />
                    
                    {!isLogin && (
                        <select className="w-full p-2 border rounded" value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})}>
                            <option value="member">Member</option>
                            <option value="admin">Admin</option>
                        </select>
                    )}
                    
                    <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
                        {isLogin ? 'Login' : 'Register'}
                    </button>
                </form>
                
                <p className="text-center mt-4 text-sm cursor-pointer text-blue-600" onClick={() => setIsLogin(!isLogin)}>
                    {isLogin ? 'Need an account? Register' : 'Already have an account? Login'}
                </p>
            </div>
        </div>
    );
}