import { useMemo } from 'react';
import { useStorage } from '../contexts/StorageContext';

export const useStats = () => {
    const { history } = useStorage();

    const stats = useMemo(() => {
        if (!history || history.length === 0) {
            return null;
        }

        // 1. Total Sessions
        const totalSessions = history.length;

        // 2. Sound Distribution (Sum of accumulated volumes)
        const distribution = { rain: 0, coffee: 0, fire: 0 };
        history.forEach(item => {
            distribution.rain += item.volumes.rain || 0;
            distribution.coffee += item.volumes.coffee || 0;
            distribution.fire += item.volumes.fire || 0;
        });

        // Normalize to percentage
        const totalVolume = distribution.rain + distribution.coffee + distribution.fire;
        const percentages = {
            rain: totalVolume ? Math.round((distribution.rain / totalVolume) * 100) : 0,
            coffee: totalVolume ? Math.round((distribution.coffee / totalVolume) * 100) : 0,
            fire: totalVolume ? Math.round((distribution.fire / totalVolume) * 100) : 0
        };

        // 3. Favorite Sound
        // Find key with max value in distribution
        const favoriteSound = Object.keys(distribution).reduce((a, b) =>
            distribution[a] > distribution[b] ? a : b
        );

        // 4. Activity (Sessions per day - simplified for now)
        // Actually, let's just do "Last Session" time
        const lastSession = new Date(history[0].timestamp).toLocaleDateString();

        return {
            totalSessions,
            percentages,
            favoriteSound, // 'rain', 'coffee', or 'fire'
            lastSession
        };

    }, [history]);

    return stats;
};
