import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer py-8 text-sm bg-gray-900 text-gray-400 mt-auto">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="footer-brand">
                        <h3 className="text-lg font-bold text-white mb-1"><span className="text-green-500">Uni</span>Services</h3>
                        <p className="text-xs">© 2026 UniServices. All rights reserved.</p>
                    </div>
                    <div className="footer-links flex gap-6">
                        <Link to="/jobs" className="hover:text-white transition-colors">Browse Jobs</Link>
                        <Link to="/create-service" className="hover:text-white transition-colors">Offer Service</Link>
                        <a href="/#about" className="hover:text-white transition-colors">About</a>
                        <a href="#" className="hover:text-white transition-colors">Help</a>
                    </div>
                    <div className="social-links flex gap-4">
                        {/* Add icons if needed */}
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                        <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
