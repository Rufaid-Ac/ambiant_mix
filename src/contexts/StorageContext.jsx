import React, { createContext, useContext, useState, useEffect } from 'react';
// Simple UUID generator fallback logic used below

// Simple UUID generator fallback if package not installed
const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

const StorageContext = createContext();

export const useStorage = () => {
    const context = useContext(StorageContext);
    if (!context) {
        throw new Error('useStorage must be used within a StorageProvider');
    }
    return context;
};

export const StorageProvider = ({ children }) => {
    const [history, setHistory] = useState([]);
    const [customPresets, setCustomPresets] = useState([]);

    // Load from local storage on mount
    useEffect(() => {
        try {
            const savedHistory = localStorage.getItem('ambient_history');
            const savedPresets = localStorage.getItem('ambient_presets');

            if (savedHistory) setHistory(JSON.parse(savedHistory));
            if (savedPresets) setCustomPresets(JSON.parse(savedPresets));
        } catch (e) {
            console.error("Failed to load persistence data", e);
        }
    }, []);

    // Save changes to local storage
    useEffect(() => {
        localStorage.setItem('ambient_history', JSON.stringify(history));
    }, [history]);

    useEffect(() => {
        localStorage.setItem('ambient_presets', JSON.stringify(customPresets));
    }, [customPresets]);

    const addToHistory = (mixName, volumes) => {
        const newItem = {
            id: generateId(),
            name: mixName,
            timestamp: new Date().toISOString(),
            volumes: { ...volumes }, // Deep copy
            // Format simple time string for display later
        };

        // Add to top, keep max 50 items
        setHistory(prev => [newItem, ...prev].slice(0, 50));
    };

    const savePreset = (name, volumes, description = 'Custom Mix') => {
        const newPreset = {
            id: generateId(),
            name,
            description,
            volumes: { ...volumes },
            gradient: 'linear-gradient(135deg, #374151, #111827)' // Default dark gradient for custom
        };

        setCustomPresets(prev => [...prev, newPreset]);
        return newPreset;
    };

    const deletePreset = (id) => {
        setCustomPresets(prev => prev.filter(p => p.id !== id));
    };

    return (
        <StorageContext.Provider value={{
            history,
            addToHistory,
            customPresets,
            savePreset,
            deletePreset
        }}>
            {children}
        </StorageContext.Provider>
    );
};
