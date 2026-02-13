import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usersAPI } from '../utils/api';
import axios from 'axios';
import './Profile.css';
import BackButton from '../components/BackButton';

const Profile = () => {
    const { id } = useParams();
    const { user: currentUser, logout } = useAuth();
    const [profileUser, setProfileUser] = useState(null);
    const [editing, setEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        bio: '',
        university: '',
        major: '',
        skills: '',
        profilePhoto: '',
        hourlyRate: ''
    });

    const isOwnProfile = !id || (currentUser && currentUser._id === id);

    useEffect(() => {
        const fetchProfile = async () => {
            setLoading(true);
            try {
                if (isOwnProfile) {
                    setProfileUser(currentUser);
                } else {
                    // Fetch public profile
                    // Assuming endpoint exists or using a generic one. 
                    // If usersAPI doesn't have getById, we might need to add it or use axios direct.
                    // Checking util/api.js... if not there, I will use axios.
                    const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/users/${id}`);
                    setProfileUser(res.data.user);
                }
            } catch (err) {
                setError('Failed to load profile');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        if (currentUser || id) {
            fetchProfile();
        }
    }, [id, currentUser, isOwnProfile]);

    useEffect(() => {
        if (profileUser && isOwnProfile) {
            setFormData({
                name: profileUser.name || '',
                bio: profileUser.bio || '',
                university: profileUser.university || '',
                major: profileUser.major || '',
                skills: profileUser.skills?.join(', ') || '',
                profilePhoto: profileUser.profilePhoto || '',
                hourlyRate: profileUser.hourlyRate || ''
            });
        }
    }, [profileUser, isOwnProfile]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const updateData = {
                ...formData,
                skills: formData.skills.split(',').map(s => s.trim()).filter(s => s),
                hourlyRate: Number(formData.hourlyRate)
            };

            await usersAPI.updateProfile(updateData);
            setSuccess('Profile updated successfully!');
            setEditing(false);
            window.location.reload();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="flex justify-center py-12"><div className="spinner"></div></div>;
    if (!profileUser) return <div className="container py-8"><div className="alert alert-error">Profile not found</div></div>;

    const avatarUrl = profileUser.profilePhoto ||
        `https://ui-avatars.com/api/?name=${encodeURIComponent(profileUser.name)}&background=2563eb&color=fff&size=200`;

    return (
        <div className="profile-page bg-gray-50 min-h-screen pb-12">
            {/* Top Header / Nav substitute if needed, but we have main Navbar */}

            <div className="bg-white border-b border-gray-200 mb-8">
                <div className="container max-w-6xl mx-auto py-8 px-4">
                    <BackButton />
                    <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                        <div className="flex items-start gap-6">
                            <div className="relative">
                                <img src={avatarUrl} alt={profileUser.name} className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-white shadow-md" />
                                <div className="absolute bottom-1 right-1 w-6 h-6 bg-green-500 border-2 border-white rounded-full"></div>
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 mb-1">{profileUser.name}</h1>
                                <div className="flex items-center gap-2 text-gray-600 mb-2">
                                    <span>📍 {profileUser.university || 'University Student'}</span>
                                    <span>•</span>
                                    <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} local time</span>
                                </div>
                                <div className="flex gap-4 mt-3">
                                    <div className="flex items-center gap-1 text-sm font-semibold text-gray-700">
                                        <span className="text-green-600">♛</span> 100% Job Success
                                    </div>
                                    <div className="flex items-center gap-1 text-sm font-semibold text-gray-700">
                                        <span className="text-blue-600">Top Rated</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            {isOwnProfile ? (
                                <>
                                    <button className="btn btn-outline" onClick={() => setEditing(!editing)}>
                                        {editing ? 'Cancel Editing' : 'Edit Profile'}
                                    </button>
                                    <button className="btn btn-ghost" onClick={logout}>Logout</button>
                                </>
                            ) : (
                                <button className="btn btn-primary rounded-full px-8">Hire Me</button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="container max-w-6xl mx-auto px-4">
                {error && <div className="alert alert-error mb-4">{error}</div>}
                {success && <div className="alert alert-success mb-4">{success}</div>}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Sidebar (Stats, Video, etc - on Desktop usually left in Upwork profile view? Actually Upwork has 1/3 Left (Video, Hourly, Education) and 2/3 Right (Title, Overview) layout often reversed or varied. Let's do 1/3 Left Sidebar, 2/3 Right Main) */}

                    <div className="lg:col-span-1 space-y-6">
                        {/* View Profile Mode */}
                        {!editing && (
                            <>
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                    <h3 className="font-bold text-lg mb-4">Video Introduction</h3>
                                    <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 mb-4 cursor-pointer hover:bg-gray-200 transition-colors">
                                        <span className="text-4xl">▶</span>
                                    </div>
                                </div>

                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                    <h3 className="font-bold text-lg mb-4">Hours per week</h3>
                                    <p className="text-gray-700">More than 30 hrs/week</p>
                                    <p className="text-sm text-gray-500 mt-1">Open to contract to hire</p>
                                </div>

                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                    <h3 className="font-bold text-lg mb-4">Languages</h3>
                                    <p className="text-gray-700"><strong>English:</strong> Native or Bilingual</p>
                                    <p className="text-gray-700 mt-2"><strong>Hindi:</strong> Native or Bilingual</p>
                                </div>

                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                    <h3 className="font-bold text-lg mb-4">Education</h3>
                                    <div className="mb-3">
                                        <h4 className="font-semibold text-gray-900">{profileUser.university}</h4>
                                        <p className="text-gray-600">{profileUser.major}</p>
                                        <p className="text-sm text-gray-500">2022 - 2026 (Expected)</p>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {editing ? (
                            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                                <h2 className="text-xl font-bold mb-6">Edit Profile</h2>
                                <form onSubmit={handleSubmit}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="form-group col-span-2">
                                            <label className="form-label">Full Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="form-input"
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">University</label>
                                            <input
                                                type="text"
                                                name="university"
                                                value={formData.university}
                                                onChange={handleChange}
                                                className="form-input"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Major (Title)</label>
                                            <input
                                                type="text"
                                                name="major"
                                                value={formData.major}
                                                onChange={handleChange}
                                                className="form-input"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Hourly Rate ($)</label>
                                            <input
                                                type="number"
                                                name="hourlyRate"
                                                value={formData.hourlyRate}
                                                onChange={handleChange}
                                                className="form-input"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Profile Photo URL</label>
                                            <input
                                                type="text"
                                                name="profilePhoto"
                                                value={formData.profilePhoto}
                                                onChange={handleChange}
                                                className="form-input"
                                            />
                                        </div>
                                        <div className="form-group col-span-2">
                                            <label className="form-label">Bio / Overview</label>
                                            <textarea
                                                name="bio"
                                                value={formData.bio}
                                                onChange={handleChange}
                                                className="form-input"
                                                rows="6"
                                            />
                                        </div>
                                        <div className="form-group col-span-2">
                                            <label className="form-label">Skills (Comma separated)</label>
                                            <input
                                                type="text"
                                                name="skills"
                                                value={formData.skills}
                                                onChange={handleChange}
                                                className="form-input"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex justify-end gap-4 mt-6">
                                        <button type="button" className="btn btn-ghost" onClick={() => setEditing(false)}>Cancel</button>
                                        <button type="submit" className="btn btn-primary">Save Changes</button>
                                    </div>
                                </form>
                            </div>
                        ) : (
                            <>
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h2 className="text-2xl font-bold text-gray-900">{profileUser.major || 'Freelancer'}</h2>
                                        </div>
                                        <div className="text-xl font-bold text-gray-900">
                                            ${profileUser.hourlyRate || 0}.00/hr
                                        </div>
                                    </div>

                                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap mb-6">
                                        {profileUser.bio || 'No overview provided.'}
                                    </p>

                                    <h3 className="font-bold text-lg mb-3">Skills</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {profileUser.skills && profileUser.skills.length > 0 ? (
                                            profileUser.skills.map((skill, index) => (
                                                <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium hover:bg-gray-200">
                                                    {skill}
                                                </span>
                                            ))
                                        ) : (
                                            <span className="text-gray-400 italic">No skills listed</span>
                                        )}
                                    </div>
                                </div>

                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                                    <h2 className="text-xl font-bold mb-6">Work History</h2>
                                    {/* Mock Work History */}
                                    <div className="space-y-6">
                                        <div className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                                            <div className="flex justify-between mb-2">
                                                <h3 className="font-bold text-green-600">Calculus Tutoring for Midterms</h3>
                                                <div className="text-sm text-gray-500">Aug 2025 - Sep 2025</div>
                                            </div>
                                            <div className="flex gap-1 text-yellow-500 text-sm mb-2">★★★★★ <span className="text-gray-500 font-normal">5.00</span></div>
                                            <p className="text-gray-600 italic mb-2">"Great tutor, explained concepts very clearly!"</p>
                                            <div className="flex gap-4 text-sm font-semibold text-gray-900">
                                                <span>$150.00 earned</span>
                                                <span>Fixed Price</span>
                                            </div>
                                        </div>

                                        <div className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                                            <div className="flex justify-between mb-2">
                                                <h3 className="font-bold text-green-600">React Components Development</h3>
                                                <div className="text-sm text-gray-500">July 2025</div>
                                            </div>
                                            <div className="flex gap-1 text-yellow-500 text-sm mb-2">★★★★★ <span className="text-gray-500 font-normal">5.00</span></div>
                                            <p className="text-gray-600 italic mb-2">"Delivered high quality code on time."</p>
                                            <div className="flex gap-4 text-sm font-semibold text-gray-900">
                                                <span>$300.00 earned</span>
                                                <span>15 hrs @ $20.00/hr</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                                    <h2 className="text-xl font-bold mb-6">Portfolio</h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="group cursor-pointer">
                                            <div className="aspect-video bg-gray-100 rounded-lg mb-2 overflow-hidden relative">
                                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                                                <img src="https://placehold.co/600x400/e2e8f0/64748b?text=Project+1" alt="Portfolio" className="w-full h-full object-cover" />
                                            </div>
                                            <h3 className="font-bold text-gray-900 group-hover:text-green-600">E-commerce Website</h3>
                                        </div>
                                        <div className="group cursor-pointer">
                                            <div className="aspect-video bg-gray-100 rounded-lg mb-2 overflow-hidden relative">
                                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                                                <img src="https://placehold.co/600x400/e2e8f0/64748b?text=Project+2" alt="Portfolio" className="w-full h-full object-cover" />
                                            </div>
                                            <h3 className="font-bold text-gray-900 group-hover:text-green-600">Mobile App Design</h3>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
