import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CloudRain, Coffee, Flame, Moon, Sun, Wind, Sparkles } from 'lucide-react';
import './MoodDisplay.css';

const MoodDisplay = ({ volumes }) => {
    const { rain, coffee, fire } = volumes;

    // Determine Mood logic
    const getMood = () => {
        // Total silence
        if (rain === 0 && coffee === 0 && fire === 0) {
            return { text: "Silence", icon: Moon, color: "#64748b" };
        }

        // Single Dominant
        if (rain > 0.6 && coffee < 0.3 && fire < 0.3) return { text: "Heavy Rain", icon: CloudRain, color: "#60a5fa" };
        if (coffee > 0.6 && rain < 0.3 && fire < 0.3) return { text: "Busy Cafe", icon: Coffee, color: "#a07c5e" };
        if (fire > 0.6 && rain < 0.3 && coffee < 0.3) return { text: "Cozy Hearth", icon: Flame, color: "#f97316" };

        // Combinations
        if (rain > 0.3 && fire > 0.3 && coffee < 0.3) return { text: "Warm Storm", icon: Wind, color: "#818cf8" }; // Indigo
        if (rain > 0.3 && coffee > 0.3) return { text: "Cafe Window", icon: CloudRain, color: "#0ea5e9" };
        if (coffee > 0.3 && fire > 0.3) return { text: "Coffee Break", icon: Coffee, color: "#d97706" };

        // Fallback/Balanced
        return { text: "Good Vibes", icon: Sparkles, color: "#10b981" };
    };

    const mood = getMood();
    const Icon = mood.icon;

    return (
        <div className="mood-wizard-container">
            <AnimatePresence mode="wait">
                <motion.div
                    key={mood.text}
                    className="mood-content"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                >
                    <div className="mood-icon-circle" style={{ backgroundColor: `${mood.color}20` }}>
                        <Icon size={24} color={mood.color} />
                    </div>
                    <div className="mood-text">
                        <span className="mood-label">Current Vibe</span>
                        <span className="mood-value" style={{ color: mood.color }}>{mood.text}</span>
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default MoodDisplay;
