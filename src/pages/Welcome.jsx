import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';
import './Welcome.css';

const Welcome = () => {
    const navigate = useNavigate();

    return (
        <div className="welcome-page">
            <div className="welcome-content">
                <motion.div
                    className="hero-icon"
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <Headphones size={64} className="animate-float" />
                </motion.div>

                <motion.h1
                    className="hero-title"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    Ambient Mix
                </motion.h1>

                <motion.p
                    className="hero-description"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                >
                    Craft your perfect soundscape for focus, relaxation, or sleep.
                    Mix rain, coffee shop, and fireplace sounds to find your flow.
                </motion.p>

                <motion.button
                    className="cta-button"
                    onClick={() => navigate('/mixer')}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                >
                    Start Mixing
                    <ArrowRight size={20} />
                </motion.button>
            </div>

            <div className="bg-gradient-overlay"></div>
        </div>
    );
};

export default Welcome;
