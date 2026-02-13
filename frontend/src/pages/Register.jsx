import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Auth.css';
import BackButton from '../components/BackButton';

const Register = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        university: '',
        major: '',
        primaryRole: '', // 'buyer' or 'seller'
        skills: '', // comma separated string for input
        hourlyRate: '',
        bio: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleRoleSelect = (role) => {
        setFormData({ ...formData, primaryRole: role });
    };

    const nextStep = () => {
        if (formData.primaryRole) {
            setStep(2);
        } else {
            setError('Please select a role to continue');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validation
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);

        try {
            const { confirmPassword, skills, ...rest } = formData;

            // Format data for backend
            const registerData = {
                ...rest,
                skills: skills.split(',').map(s => s.trim()).filter(s => s),
                hourlyRate: Number(formData.hourlyRate) || 0
            };

            await register(registerData);

            if (formData.primaryRole === 'seller') {
                navigate('/dashboard'); // Direct to dashboard for now, or profile setup
            } else {
                navigate('/dashboard');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to register. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg">
                <BackButton />
                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
                        <p className="text-red-700">{error}</p>
                    </div>
                )}

                {step === 1 ? (
                    // Step 1: Role Selection
                    <div className="role-selection space-y-6">
                        <div className="text-center">
                            <h2 className="text-3xl font-extrabold text-gray-900">Join as a client or freelancer</h2>
                            <p className="mt-2 text-sm text-gray-600">Select how you want to use UniServices</p>
                        </div>

                        <div className="grid grid-cols-1 gap-4 mt-8">
                            <div
                                onClick={() => handleRoleSelect('buyer')}
                                className={`relative p-6 border-2 rounded-xl cursor-pointer hover:border-blue-500 transition-all ${formData.primaryRole === 'buyer' ? 'border-blue-600 bg-blue-50' : 'border-gray-200'}`}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-4">
                                        <span className="text-2xl">🔍</span>
                                        <div>
                                            <h3 className="text-lg font-medium text-gray-900">I'm a client, hiring for a project</h3>
                                            <p className="text-sm text-gray-500">Find talented students to help you.</p>
                                        </div>
                                    </div>
                                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${formData.primaryRole === 'buyer' ? 'border-blue-600 bg-blue-600' : 'border-gray-300'}`}>
                                        {formData.primaryRole === 'buyer' && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                                    </div>
                                </div>
                            </div>

                            <div
                                onClick={() => handleRoleSelect('seller')}
                                className={`relative p-6 border-2 rounded-xl cursor-pointer hover:border-green-500 transition-all ${formData.primaryRole === 'seller' ? 'border-green-600 bg-green-50' : 'border-gray-200'}`}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-4">
                                        <span className="text-2xl">💻</span>
                                        <div>
                                            <h3 className="text-lg font-medium text-gray-900">I'm a freelancer, looking for work</h3>
                                            <p className="text-sm text-gray-500">Earn money by offering your skills.</p>
                                        </div>
                                    </div>
                                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${formData.primaryRole === 'seller' ? 'border-green-600 bg-green-600' : 'border-gray-300'}`}>
                                        {formData.primaryRole === 'seller' && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={nextStep}
                            disabled={!formData.primaryRole}
                            className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white transition-colors ${formData.primaryRole
                                ? 'bg-blue-600 hover:bg-blue-700'
                                : 'bg-gray-300 cursor-not-allowed'
                                }`}
                        >
                            {formData.primaryRole ? 'Create Account' : 'Select a Role'}
                        </button>

                        <div className="text-center mt-4">
                            <p className="text-sm text-gray-600">
                                Already have an account? <Link to="/login" className="font-medium text-blue-600 hover:text-blue-500">Log In</Link>
                            </p>
                        </div>
                    </div>
                ) : (
                    // Step 2: Form Data
                    <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
                        <div className="text-center mb-8">
                            <h2 className="text-2xl font-bold text-gray-900">
                                {formData.primaryRole === 'seller' ? 'Sign up to find work you love' : 'Sign up to hire talent'}
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 gap-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    required
                                    minLength="6"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    required
                                    minLength="6"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            {/* University Info - Common for Students */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">University</label>
                                    <input
                                        type="text"
                                        name="university"
                                        required
                                        value={formData.university}
                                        onChange={handleChange}
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Major</label>
                                    <input
                                        type="text"
                                        name="major"
                                        required
                                        value={formData.major}
                                        onChange={handleChange}
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            {/* Freelancer Specific Fields */}
                            {formData.primaryRole === 'seller' && (
                                <>
                                    <div className="border-t pt-4 mt-2">
                                        <h3 className="text-md font-medium text-gray-900 mb-3">Professional Profile</h3>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Skills (Keywords)</label>
                                            <input
                                                type="text"
                                                name="skills"
                                                placeholder="e.g. Graphic Design, Python, Calculus"
                                                value={formData.skills}
                                                onChange={handleChange}
                                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                            />
                                            <p className="text-xs text-gray-500 mt-1">Separate with commas</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Hourly Rate ($/hr)</label>
                                            <input
                                                type="number"
                                                name="hourlyRate"
                                                min="0"
                                                value={formData.hourlyRate}
                                                onChange={handleChange}
                                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Bio / Overview</label>
                                        <textarea
                                            name="bio"
                                            rows="3"
                                            placeholder="Tell clients about your experience and eligibility..."
                                            value={formData.bio}
                                            onChange={handleChange}
                                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                        />
                                    </div>
                                </>
                            )}
                        </div>

                        <div className="flex gap-4">
                            <button
                                type="button"
                                onClick={() => setStep(1)}
                                className="w-1/3 py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                Back
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-2/3 flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                {loading ? 'Creating Account...' : 'Create Account'}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Register;
