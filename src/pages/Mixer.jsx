import React, { useState, useEffect, useRef } from 'react';
import { useAudio } from '../contexts/AudioContext';
import { useStorage } from '../contexts/StorageContext';
import SoundSlider from '../components/mixer/SoundSlider';
import MoodDisplay from '../components/mixer/MoodDisplay';
import MoodRecommender from '../components/mixer/MoodRecommender';
import { CloudRain, Coffee, Flame, Play, Pause, Volume2, VolumeX, Save, Check } from 'lucide-react';
import './Mixer.css';

const Mixer = () => {
    const {
        isPlaying,
        togglePlay,
        volumes,
        updateVolume,
        masterVolume,
        setMasterVolume
    } = useAudio();

    const { addToHistory, savePreset } = useStorage();

    const [showSaveModal, setShowSaveModal] = useState(false);
    const [mixName, setMixName] = useState('');
    const [saveStatus, setSaveStatus] = useState('idle'); // idle, saving, saved

    // Ref for history tracking logic
    const playStartTime = useRef(null);
    const hasLoggedHistory = useRef(false);

    // History Tracking Logic
    useEffect(() => {
        let timeout;
        if (isPlaying) {
            playStartTime.current = Date.now();
            hasLoggedHistory.current = false;

            // Log to history after 5 seconds of continuous playback
            timeout = setTimeout(() => {
                if (!hasLoggedHistory.current && isPlaying) {
                    addToHistory('Session Mix', volumes);
                    hasLoggedHistory.current = true;
                    // console.log('Logged to history');
                }
            }, 5000);
        } else {
            if (timeout) clearTimeout(timeout);
        }

        return () => {
            if (timeout) clearTimeout(timeout);
        };
    }, [isPlaying, volumes, addToHistory]);

    const sounds = [
        { id: 'rain', label: 'Rain', icon: CloudRain, color: '#60a5fa' },
        { id: 'coffee', label: 'Coffee Shop', icon: Coffee, color: '#a07c5e' },
        { id: 'fire', label: 'Fireplace', icon: Flame, color: '#f97316' },
    ];

    const handleSave = (e) => {
        e.preventDefault();
        if (!mixName.trim()) return;

        savePreset(mixName, volumes);
        setSaveStatus('saved');
        setTimeout(() => {
            setShowSaveModal(false);
            setSaveStatus('idle');
            setMixName('');
        }, 1500);
    };

    return (
        <div className="mixer-page">
            <header className="mixer-header">
                <h1>Sound Mixer</h1>
                <p>Mix ambient sounds for focus and relaxation</p>
            </header>

            <MoodDisplay volumes={volumes} />

            <MoodRecommender onRecommend={(newVolumes) => {
                Object.entries(newVolumes).forEach(([key, val]) => updateVolume(key, val));
            }} />

            <div className="sliders-grid">
                {sounds.map((sound) => (
                    <SoundSlider
                        key={sound.id}
                        label={sound.label}
                        icon={sound.icon}
                        color={sound.color}
                        value={volumes[sound.id]}
                        onChange={(val) => updateVolume(sound.id, val)}
                    />
                ))}
            </div>

            <div className="controls-area">
                <div className="main-actions">
                    <button
                        className={`play-pause-btn ${isPlaying ? 'playing' : ''}`}
                        onClick={togglePlay}
                        aria-label={isPlaying ? "Pause" : "Play"}
                    >
                        {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
                    </button>

                    <button
                        className="action-btn save-btn"
                        onClick={() => setShowSaveModal(true)}
                        title="Save to Presets"
                    >
                        <Save size={24} />
                    </button>
                </div>

                <div className="master-volume-control">
                    {masterVolume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
                    <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={masterVolume}
                        onChange={(e) => setMasterVolume(parseFloat(e.target.value))}
                        className="master-slider"
                        aria-label="Master Volume"
                    />
                </div>
            </div>

            {/* Save Modal */}
            {showSaveModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2>Save Custom Mix</h2>
                        <form onSubmit={handleSave}>
                            <input
                                type="text"
                                placeholder="Name your mix (e.g. 'Late Night Code')"
                                value={mixName}
                                onChange={(e) => setMixName(e.target.value)}
                                autoFocus
                                maxLength={30}
                            />
                            <div className="modal-actions">
                                <button type="button" onClick={() => setShowSaveModal(false)}>Cancel</button>
                                <button type="submit" disabled={!mixName.trim() || saveStatus === 'saved'}>
                                    {saveStatus === 'saved' ? <Check size={18} /> : 'Save Preset'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Mixer;
