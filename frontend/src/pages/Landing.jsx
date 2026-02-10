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
            <section className="hero">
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
                                    <Link to="/login" className="btn btn-outline btn-lg">
                                        Sign In
                                    </Link>
                                </>
                            )}
                        </div>
                        <div className="hero-stats">
                            <div className="stat">
                                <div className="stat-number">1000+</div>
                                <div className="stat-label">Students</div>
                            </div>
                            <div className="stat">
                                <div className="stat-number">500+</div>
                                <div className="stat-label">Services</div>
                            </div>
                            <div className="stat">
                                <div className="stat-number">2000+</div>
                                <div className="stat-label">Completed</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="categories-section py-16">
                <div className="container">
                    <div className="section-header text-center mb-8">
                        <h2>Popular Categories</h2>
                        <p className="text-secondary">Find the perfect service for your needs</p>
                    </div>
                    <div className="categories-grid">
                        {categories.map((category, index) => (
                            <div
                                key={index}
                                className="category-card animate-fade-in"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="category-icon" style={{ background: `${category.color}20`, color: category.color }}>
                                    {category.icon}
                                </div>
                                <h3>{category.name}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section py-16">
                <div className="container">
                    <div className="section-header text-center mb-8">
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
            <section className="cta-section py-16">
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
                                <>
                                    <Link to="/register" className="btn btn-secondary btn-lg">
                                        Sign Up Now
                                    </Link>
                                    <Link to="/dashboard" className="btn btn-outline btn-lg">
                                        Browse Services
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-brand">
                            <h3><span className="gradient-text">Uni</span>Services</h3>
                            <p>Empowering students to help each other succeed</p>
                        </div>
                        <div className="footer-links">
                            <div className="footer-column">
                                <h4>Platform</h4>
                                <Link to="/dashboard">Browse Services</Link>
                                <Link to="/create-service">Offer Service</Link>
                            </div>
                            <div className="footer-column">
                                <h4>Support</h4>
                                <a href="#help">Help Center</a>
                                <a href="#contact">Contact Us</a>
                            </div>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2026 UniServices. Built with ❤️ for students.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
