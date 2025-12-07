import React, { useState } from 'react';
import { Wand2, X } from 'lucide-react';
import './MoodRecommender.css';

const MOODS = [
    {
        id: 'stressed',
        label: 'Stressed',
        emoji: '😫',
        volumes: { rain: 0.8, coffee: 0.0, fire: 0.4 },
        desc: 'Deep Calm'
    },
    {
        id: 'distracted',
        label: 'Distracted',
        emoji: '😵',
        volumes: { rain: 1.0, coffee: 0.0, fire: 0.0 },
        desc: 'Isolation'
    },
    {
        id: 'tired',
        label: 'Tired',
        emoji: '😴',
        volumes: { rain: 0.1, coffee: 0.9, fire: 0.0 },
        desc: 'Stimulation'
    },
    {
        id: 'anxious',
        label: 'Anxious',
        emoji: '😰',
        volumes: { rain: 0.4, coffee: 0.0, fire: 0.8 },
        desc: 'Grounding'
    },
    {
        id: 'boring',
        label: 'Bored',
        emoji: '😐',
        volumes: { rain: 0.5, coffee: 0.5, fire: 0.3 },
        desc: 'Dynamic'
    },
];

const MoodRecommender = ({ onRecommend }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleSelect = (mood) => {
        onRecommend(mood.volumes);
        setIsOpen(false);
    };

    return (
        <div className="mood-recommender-wrapper">
            <button
                className="recommend-trigger-btn"
                onClick={() => setIsOpen(true)}
                title="Suggest a mix"
            >
                <Wand2 size={20} />
                <span>Mood Magic</span>
            </button>

            {isOpen && (
                <div className="recommender-overlay" onClick={() => setIsOpen(false)}>
                    <div className="recommender-card" onClick={e => e.stopPropagation()}>
                        <div className="recommender-header">
                            <h3>How are you feeling?</h3>
                            <button className="close-btn" onClick={() => setIsOpen(false)}>
                                <X size={20} />
                            </button>
                        </div>

                        <div className="mood-chips">
                            {MOODS.map(mood => (
                                <button
                                    key={mood.id}
                                    className="mood-chip"
                                    onClick={() => handleSelect(mood)}
                                >
                                    <span className="mood-emoji">{mood.emoji}</span>
                                    <div className="mood-info">
                                        <span className="mood-label">{mood.label}</span>
                                        <span className="mood-desc">{mood.desc}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MoodRecommender;
