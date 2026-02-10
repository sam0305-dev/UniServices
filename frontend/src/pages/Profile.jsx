import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { usersAPI } from '../utils/api';
import './Profile.css';

const Profile = () => {
    const { user, logout } = useAuth();
    const [editing, setEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        bio: '',
        university: '',
        major: '',
        skills: '',
        profilePhoto: ''
    });

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                bio: user.bio || '',
                university: user.university || '',
                major: user.major || '',
                skills: user.skills?.join(', ') || '',
                profilePhoto: user.profilePhoto || ''
            });
        }
    }, [user]);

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
                skills: formData.skills.split(',').map(s => s.trim()).filter(s => s)
            };

            await usersAPI.updateProfile(updateData);
            setSuccess('Profile updated successfully!');
            setEditing(false);
            window.location.reload(); // Refresh to get updated user data
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    const avatarUrl = user?.profilePhoto ||
        `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=2563eb&color=fff&size=200`;

    return (
        <div className="profile-page">
            <div className="container py-8">
                <div className="profile-header">
                    <h1>My Profile</h1>
                    <button className="btn btn-outline" onClick={logout}>
                        Logout
                    </button>
                </div>

                {error && <div className="alert alert-error">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}

                <div className="profile-container">
                    {/* Profile Card */}
                    <div className="profile-card">
                        <div className="profile-avatar-section">
                            <img src={avatarUrl} alt={user?.name} className="profile-avatar" />
                            <div className="profile-info-header">
                                <h2>{user?.name}</h2>
                                <p>{user?.email}</p>
                                <div className="profile-stats">
                                    <span>⭐ {user?.rating?.toFixed(1) || '5.0'}</span>
                                    <span>• {user?.totalServices || 0} services</span>
                                    <span>• {user?.totalBookings || 0} bookings</span>
                                </div>
                            </div>
                        </div>

                        {!editing ? (
                            <div className="profile-details">
                                <div className="detail-section">
                                    <h3>About</h3>
                                    <p>{user?.bio || 'No bio added yet'}</p>
                                </div>

                                <div className="detail-section">
                                    <h3>Education</h3>
                                    <p><strong>University:</strong> {user?.university || 'Not specified'}</p>
                                    <p><strong>Major:</strong> {user?.major || 'Not specified'}</p>
                                </div>

                                <div className="detail-section">
                                    <h3>Skills</h3>
                                    {user?.skills && user.skills.length > 0 ? (
                                        <div className="skills-list">
                                            {user.skills.map((skill, index) => (
                                                <span key={index} className="skill-tag">{skill}</span>
                                            ))}
                                        </div>
                                    ) : (
                                        <p>No skills added yet</p>
                                    )}
                                </div>

                                <button
                                    className="btn btn-primary w-full"
                                    onClick={() => setEditing(true)}
                                >
                                    Edit Profile
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="profile-form">
                                <div className="form-group">
                                    <label className="form-label">Name</label>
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
                                    <label className="form-label">Bio</label>
                                    <textarea
                                        name="bio"
                                        value={formData.bio}
                                        onChange={handleChange}
                                        className="form-input"
                                        rows="4"
                                        placeholder="Tell others about yourself..."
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
                                    <label className="form-label">Major</label>
                                    <input
                                        type="text"
                                        name="major"
                                        value={formData.major}
                                        onChange={handleChange}
                                        className="form-input"
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Skills (comma-separated)</label>
                                    <input
                                        type="text"
                                        name="skills"
                                        value={formData.skills}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="e.g., JavaScript, Design, Writing"
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Profile Photo URL (optional)</label>
                                    <input
                                        type="url"
                                        name="profilePhoto"
                                        value={formData.profilePhoto}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="https://example.com/photo.jpg"
                                    />
                                </div>

                                <div className="form-actions">
                                    <button
                                        type="button"
                                        className="btn btn-outline"
                                        onClick={() => setEditing(false)}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={loading}
                                    >
                                        {loading ? 'Saving...' : 'Save Changes'}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>

                    {/* Account Info */}
                    <div className="account-info">
                        <h3>Account Information</h3>
                        <div className="info-item">
                            <span className="info-label">Role:</span>
                            <span className="info-value">
                                <span className={`badge badge-${user?.role === 'admin' ? 'primary' : 'success'}`}>
                                    {user?.role}
                                </span>
                            </span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Status:</span>
                            <span className="info-value">
                                <span className={`badge badge-${user?.isActive ? 'success' : 'error'}`}>
                                    {user?.isActive ? 'Active' : 'Inactive'}
                                </span>
                            </span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Member Since:</span>
                            <span className="info-value">
                                {new Date(user?.createdAt).toLocaleDateString()}
                            </span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Total Services:</span>
                            <span className="info-value">{user?.totalServices || 0}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Total Bookings:</span>
                            <span className="info-value">{user?.totalBookings || 0}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
