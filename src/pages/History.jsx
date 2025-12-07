import React from 'react';
import { useStorage } from '../contexts/StorageContext';
import { useAudio } from '../contexts/AudioContext';
import { useNavigate } from 'react-router-dom';
import { History as HistoryIcon, Play } from 'lucide-react';
import './History.css';

const History = () => {
    const { history } = useStorage();
    const { updateVolume, togglePlay, isPlaying } = useAudio();
    const navigate = useNavigate();

    const replayMix = (item) => {
        updateVolume('rain', item.volumes.rain);
        updateVolume('coffee', item.volumes.coffee);
        updateVolume('fire', item.volumes.fire);
        if (!isPlaying) togglePlay();
        navigate('/mixer');
    };

    const formatDate = (isoString) => {
        const date = new Date(isoString);
        return date.toLocaleString('en-US', {
            day: 'numeric',
            month: 'short',
            hour: 'numeric',
            minute: '2-digit'
        });
    };

    const formatMixDescription = (volumes) => {
        // e.g. "Rain: 80%, Fire: 20%"
        return Object.entries(volumes)
            .filter(([_, val]) => val > 0.05)
            .map(([key, val]) => `${key.charAt(0).toUpperCase() + key.slice(1)} ${Math.round(val * 100)}%`)
            .join(', ');
    };

    return (
        <div className="history-page">
            <header className="page-header">
                <h1>Playback History</h1>
                <p>Your recent listening sessions</p>
            </header>

            <div className="history-list">
                {history.map(item => (
                    <div key={item.id} className="history-item">
                        <div className="history-icon">
                            <HistoryIcon size={24} color="var(--accent-primary)" />
                        </div>
                        <div className="history-info">
                            <h3>{item.name}</h3>
                            <span className="history-meta">{formatDate(item.timestamp)}</span>
                            <span className="history-mix">{formatMixDescription(item.volumes)}</span>
                        </div>
                        <button
                            className="history-play-btn"
                            title="Replay"
                            onClick={() => replayMix(item)}
                        >
                            <Play size={20} fill="currentColor" />
                        </button>
                    </div>
                ))}
                {history.length === 0 && (
                    <div className="no-history">
                        <p>No history yet.</p>
                        <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>Start listening for at least 5 seconds to log a session.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default History;
