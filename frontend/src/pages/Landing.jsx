import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Landing.css';

const Landing = () => {
    const { isAuthenticated } = useAuth();

    const features = [
        {
            icon: '🎓',
            title: 'Student-Focused',
            description: 'Built by students, for students. Connect with peers who understand your needs.'
        },
        {
            icon: '⚡',
            title: 'Fast & Easy',
            description: 'Simple booking process. Get help quickly without the hassle.'
        },
        {
            icon: '💰',
            title: 'Affordable',
            description: 'Student-friendly prices. Quality services that fit your budget.'
        },
        {
            icon: '🔒',
            title: 'Secure',
            description: 'Safe and secure platform. Your data and transactions are protected.'
        }
    ];

    const categories = [
        { name: 'Resume Help', icon: '📄', color: '#2563eb' },
        { name: 'Coding Help', icon: '💻', color: '#10b981' },
        { name: 'Tutoring', icon: '📚', color: '#8b5cf6' },
        { name: 'Design', icon: '🎨', color: '#f59e0b' },
        { name: 'Presentation', icon: '📊', color: '#ec4899' },
        { name: 'Writing', icon: '✍️', color: '#06b6d4' },
    ];



    return (
        <div className="landing">
            {/* Hero Section */}
            <section id="hero" className="hero min-h-screen flex items-center justify-center relative">
                <div className="hero-background">
                    <div className="hero-gradient"></div>
                </div>
                <div className="container">
                    <div className="hero-content animate-fade-in">
                        <h1 className="hero-title">
                            Student-to-Student
                            <br />
                            <span className="gradient-text">Micro-Services</span>
                            <br />
                            Marketplace
                        </h1>
                        <p className="hero-description">
                            Connect with talented students offering resume reviews, coding help, tutoring,
                            design services, and more. Get the help you need from peers who understand.
                        </p>
                        <div className="hero-buttons">
                            {isAuthenticated ? (
                                <Link to="/dashboard" className="btn btn-primary btn-lg">
                                    Browse Services
                                </Link>
                            ) : (
                                <>
                                    <Link to="/register" className="btn btn-primary btn-lg">
                                        Get Started Free
                                    </Link>
                                    <div className="flex gap-4">
                                        <Link to="/dashboard" className="btn btn-secondary btn-lg">
                                            Browse Services
                                        </Link>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* About Us Section */}
            <section id="about" className="about-section min-h-screen flex items-center py-16">
                <div className="container">
                    <div className="about-content">
                        <div className="about-text">
                            <h2>About UniServices</h2>
                            <p>
                                UniServices was born from a simple idea: students have incredible skills, but lack a dedicated platform to share them.
                                We bridge the gap between students who need help and those who can provide it.
                            </p>
                            <p>
                                Whether you're an engineering student needing a logo, or a design student needing help with calculus,
                                UniServices creates a community where talent meets opportunity. We believe in:
                            </p>
                            <ul className="about-list">
                                <li>✨ <strong>Simplicity:</strong> Easy to book, easy to deliver.</li>
                                <li>🤝 <strong>Community:</strong> Fostering connections across campuses.</li>
                                <li>🚀 <strong>Growth:</strong> Helping students build portfolios and earn income.</li>
                            </ul>
                        </div>
                        <div className="about-image">
                            <div className="about-card">
                                <h3>Our Mission</h3>
                                <p>To empower every student to achieve financial independence through their skills.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section id="services" className="categories-section min-h-screen flex items-center py-16">
                <div className="container">
                    <div className="section-header text-center mb-12">
                        <h2>Popular Categories</h2>
                        <p className="text-secondary">Find the perfect service for your needs</p>
                    </div>
                    <div className="categories-grid">
                        {categories.map((category, index) => (
                            <Link
                                to={`/jobs?category=${category.name}`}
                                key={index}
                                className="category-card animate-fade-in block"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="category-icon" style={{ background: `${category.color}20`, color: category.color }}>
                                    {category.icon}
                                </div>
                                <h3 className="text-gray-900 font-semibold">{category.name}</h3>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section min-h-screen flex items-center py-16 bg-gray-50">
                <div className="container">
                    <div className="section-header text-center mb-12">
                        <h2>Why Choose UniServices?</h2>
                        <p className="text-secondary">The best platform for student services</p>
                    </div>
                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="feature-card animate-slide-in"
                                style={{ animationDelay: `${index * 150}ms` }}
                            >
                                <div className="feature-icon">{feature.icon}</div>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section min-h-screen flex items-center py-16">
                <div className="container">
                    <div className="cta-card">
                        <h2>Ready to Get Started?</h2>
                        <p>Join thousands of students offering and requesting services</p>
                        <div className="cta-buttons">
                            {isAuthenticated ? (
                                <Link to="/create-service" className="btn btn-secondary btn-lg">
                                    Create Your Service
                                </Link>
                            ) : (
                                <Link to="/register" className="btn btn-secondary btn-lg">
                                    Sign Up Now
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Landing;
