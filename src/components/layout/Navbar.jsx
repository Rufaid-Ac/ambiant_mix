import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sliders, List, Clock, Settings, BarChart } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? 'nav-link active' : 'nav-link';

    return (
        <nav className="navbar">
            <div className="logo">
                <Sliders className="logo-icon" size={24} color="var(--accent-primary)" />
                <span className="logo-text">AmbientMix</span>
            </div>
            <div className="nav-links">
                <Link to="/mixer" className={isActive('/mixer')}>
                    Mixer
                </Link>
                <Link to="/presets" className={isActive('/presets')}>
                    Presets
                </Link>
                <Link to="/stats" className={isActive('/stats')}>
                    Stats
                </Link>
                <Link to="/history" className={isActive('/history')}>
                    History
                </Link>
            </div>
            <div className="nav-actions">
                <div className="user-avatar">
                    {/* Placeholder for user profile */}
                    <div className="avatar-circle"></div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
