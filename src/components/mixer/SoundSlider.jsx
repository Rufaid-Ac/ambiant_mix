import React from 'react';
import './SoundSlider.css';

const SoundSlider = ({
    label,
    icon: Icon,
    value,
    onChange,
    color = 'var(--accent-primary)'
}) => {
    // Value is 0.0 to 1.0, display is 0 to 100
    const percentage = Math.round(value * 100);

    return (
        <div className="sound-slider-container">
            <div className="slider-icon">
                {Icon && <Icon size={28} color={value > 0 ? '#fff' : 'var(--text-muted)'} />}
            </div>
            <div className="slider-label">{label}</div>

            <div className="slider-track-wrapper">
                <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={value}
                    onChange={(e) => onChange(parseFloat(e.target.value))}
                    className="vertical-slider"
                    style={{
                        '--fill-percent': `${percentage}%`,
                        '--thumb-color': color
                    }}
                    aria-label={`Volume for ${label}`}
                />
                <div className="slider-fill-bar" style={{ height: `${percentage}%`, backgroundColor: color }}></div>
            </div>

            <div className="slider-value">{percentage}%</div>
        </div>
    );
};

export default SoundSlider;
