import React, { createContext, useContext, useState, useEffect } from 'react';
import { soundEngine } from '../utils/SoundEngine';

const AudioContext = createContext();

export const useAudio = () => {
    const context = useContext(AudioContext);
    if (!context) {
        throw new Error('useAudio must be used within an AudioProvider');
    }
    return context;
};

export const AudioProvider = ({ children }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [volumes, setVolumes] = useState({
        rain: 0.5,
        coffee: 0.3,
        fire: 0.4,
    });

    // Master volume
    const [masterVolume, setMasterVolume] = useState(0.8);

    // Handle Play/Pause
    const togglePlay = () => {
        if (isPlaying) {
            setIsPlaying(false);
        } else {
            setIsPlaying(true);
            // Ensure AudioContext is running (browsers suspend it by default)
            if (soundEngine.ctx.state === 'suspended') {
                soundEngine.ctx.resume();
            }
        }
    };

    // Sync Volumes with Engine
    useEffect(() => {
        if (!isPlaying) {
            soundEngine.stopAll();
            return;
        }

        // Update engine
        Object.keys(volumes).forEach(key => {
            // Effective volume = individual * master
            const effectiveVol = volumes[key] * masterVolume;
            // 0.2 multiplier because raw noise is LOUD
            soundEngine.setVolume(key, effectiveVol * 0.2);
        });

    }, [volumes, masterVolume, isPlaying]);

    const updateVolume = (sound, value) => {
        setVolumes(prev => ({ ...prev, [sound]: value }));
    };

    return (
        <AudioContext.Provider value={{
            isPlaying,
            togglePlay,
            volumes,
            updateVolume,
            masterVolume,
            setMasterVolume
        }}>
            {children}
        </AudioContext.Provider>
    );
};
