import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx'
function Register() {
    const { signIn, signUp, signOut, error } = useAuth();
    const [formData, setFormData] = useState({email: '', password: '', confirmPassword: ''});
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]:value }));
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        if(formData.password != formData.confirmPassword) {
            setLoading(false);
            return;
        }
        let success = await signUp(formData.email, formData.password);
        console.log(success);
        setLoading(false);
        if(success)  {
            setFormData({ email: '', password: '', confirmPassword: '' });
            navigate('/');
        }
    }
    return (
        <div className="min-h-screen bg-gray-950 flex items-center justify-center p-6">
            <div className="w-full max-w-xl bg-gray-900 border border-gray-800 rounded-2xl p-6">

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1.5 col-span-2">
                            <label className="text-xs font-medium text-gray-400">Email</label>
                            <input
                                name="email"
                                onChange={handleChange}
                                value={formData.email}
                                placeholder="write email"
                                rows={3}
                                className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gray-500 resize-none"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5 col-span-2">
                            <label className="text-xs font-medium text-gray-400">Password</label>
                            <input
                                name="password"
                                onChange={handleChange}
                                value={formData.password}
                                type="password"
                                placeholder="write password"
                                className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gray-500"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5 col-span-2">
                            <label className="text-xs font-medium text-gray-400">Confirm password</label>
                            <input
                                name="confirmPassword"
                                onChange={handleChange}
                                value={formData.confirmPassword}
                                type="password"
                                placeholder="Confirm password"
                                className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gray-500"
                            />
                        </div>

                    </div>

                    {error && <p className='text-red-400 text-sm'>{error}</p>}

                    <div className="flex justify-end gap-2 mt-6 pt-5 border-t border-gray-800">
                        <button
                            type="button"
                            className="px-4 py-2 text-sm text-gray-400 border border-gray-700 rounded-lg hover:bg-gray-800"
                            onClick={() => navigate('../../auth/login')}
                        >
                            Already Registered
                        </button>
                        {loading && <p className='text-blue-400 text-sm'>Signing up...</p>}
                        {!loading && <button
                            type="submit"
                            className="px-4 py-2 text-sm font-medium text-gray-950 bg-white rounded-lg hover:bg-gray-100"
                        >
                            Sign up
                        </button>}
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Register;