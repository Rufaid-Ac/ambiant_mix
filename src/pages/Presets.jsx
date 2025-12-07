import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAudio } from '../contexts/AudioContext';
import { useStorage } from '../contexts/StorageContext';
import { Play, Heart, Share2, Trash2 } from 'lucide-react';
import './Presets.css';

const CURATED_PRESETS = [
    {
        id: 'deep-work',
        name: 'Deep Work',
        description: 'Heavy rain with a cozy fireplace to block out all distractions.',
        volumes: { rain: 0.8, coffee: 0.1, fire: 0.5 },
        gradient: 'linear-gradient(135deg, #1e293b, #0f172a)'
    },
    {
        id: 'cafe-vibes',
        name: 'Morning Café',
        description: 'Bustling coffee shop ambience with light rain outside.',
        volumes: { rain: 0.3, coffee: 0.8, fire: 0.0 },
        gradient: 'linear-gradient(135deg, #451a03, #78350f)'
    },
    {
        id: 'cozy-night',
        name: 'Cozy Night',
        description: 'Just the crackling fire and silence.',
        volumes: { rain: 0.0, coffee: 0.0, fire: 0.9 },
        gradient: 'linear-gradient(135deg, #7c2d12, #9a3412)'
    },
    {
        id: 'stormy-study',
        name: 'Stormy Study',
        description: 'Intense rain for deep concentration.',
        volumes: { rain: 1.0, coffee: 0.0, fire: 0.2 },
        gradient: 'linear-gradient(135deg, #334155, #475569)'
    }
];

const Presets = () => {
    const { updateVolume, togglePlay, isPlaying } = useAudio();
    const { customPresets, deletePreset } = useStorage();
    const navigate = useNavigate();

    const loadPreset = (preset) => {
        updateVolume('rain', preset.volumes.rain);
        updateVolume('coffee', preset.volumes.coffee);
        updateVolume('fire', preset.volumes.fire);
        if (!isPlaying) togglePlay();
        navigate('/mixer');
    };

    return (
        <div className="presets-page">
            <header className="page-header">
                <h1>Sound Presets</h1>
                <p>Curated mixes for every mood</p>
            </header>

            {/* Custom Presets Section */}
            {customPresets.length > 0 && (
                <section className="presets-section">
                    <h2 className="section-title">My Mixes</h2>
                    <div className="presets-grid">
                        {customPresets.map(preset => (
                            <div key={preset.id} className="preset-card custom-card" style={{ background: preset.gradient }}>
                                <div className="preset-content">
                                    <h3>{preset.name}</h3>
                                    <p>{preset.description}</p>
                                </div>

                                <div className="preset-actions">
                                    <button
                                        className="play-preset-btn"
                                        onClick={() => loadPreset(preset)}
                                    >
                                        <Play size={18} fill="currentColor" />
                                        Play Now
                                    </button>
                                    <button
                                        className="icon-btn delete-btn"
                                        onClick={() => deletePreset(preset.id)}
                                        title="Delete Mix"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Curated Section */}
            <section className="presets-section">
                {customPresets.length > 0 && <h2 className="section-title">Curated</h2>}
                <div className="presets-grid">
                    {CURATED_PRESETS.map(preset => (
                        <div key={preset.id} className="preset-card" style={{ background: preset.gradient }}>
                            <div className="preset-content">
                                <h3>{preset.name}</h3>
                                <p>{preset.description}</p>
                            </div>

                            <div className="preset-actions">
                                <button
                                    className="play-preset-btn"
                                    onClick={() => loadPreset(preset)}
                                >
                                    <Play size={18} fill="currentColor" />
                                    Play Now
                                </button>
                                <div className="secondary-actions">
                                    <button className="icon-btn"><Heart size={18} /></button>
                                    <button className="icon-btn"><Share2 size={18} /></button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Presets;
