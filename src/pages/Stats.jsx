import React from 'react';
import { useStats } from '../hooks/useStats';
import { BarChart, Activity, Award, Calendar } from 'lucide-react';
import './Stats.css';

const Stats = () => {
    const stats = useStats();

    if (!stats) {
        return (
            <div className="stats-page empty-state">
                <Activity size={48} className="empty-icon" />
                <h2>No Data Yet</h2>
                <p>Start mixing sounds to generate insights!</p>
            </div>
        );
    }

    const { totalSessions, percentages, favoriteSound, lastSession } = stats;

    const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

    return (
        <div className="stats-page">
            <header className="page-header">
                <h1>Your Insights</h1>
                <p>Track your focus habits and preferences</p>
            </header>

            {/* Overview Cards */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon-wrapper blue">
                        <BarChart size={24} color="#60a5fa" />
                    </div>
                    <div className="stat-value">{totalSessions}</div>
                    <div className="stat-label">Total Sessions</div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon-wrapper green">
                        <Award size={24} color="#10b981" />
                    </div>
                    <div className="stat-value">{capitalize(favoriteSound)}</div>
                    <div className="stat-label">Favorite Sound</div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon-wrapper orange">
                        <Calendar size={24} color="#f97316" />
                    </div>
                    <div className="stat-value">{lastSession}</div>
                    <div className="stat-label">Last Active</div>
                </div>
            </div>

            {/* Sound Preference Chart */}
            <section className="chart-section">
                <h2>Sound Preference</h2>
                <div className="bar-chart-container">
                    {/* Rain */}
                    <div className="chart-row">
                        <span className="chart-label">Rain</span>
                        <div className="chart-track">
                            <div
                                className="chart-fill rain-fill"
                                style={{ width: `${percentages.rain}%` }}
                            ></div>
                        </div>
                        <span className="chart-value">{percentages.rain}%</span>
                    </div>

                    {/* Coffee */}
                    <div className="chart-row">
                        <span className="chart-label">Coffee</span>
                        <div className="chart-track">
                            <div
                                className="chart-fill coffee-fill"
                                style={{ width: `${percentages.coffee}%` }}
                            ></div>
                        </div>
                        <span className="chart-value">{percentages.coffee}%</span>
                    </div>

                    {/* Fire */}
                    <div className="chart-row">
                        <span className="chart-label">Fire</span>
                        <div className="chart-track">
                            <div
                                className="chart-fill fire-fill"
                                style={{ width: `${percentages.fire}%` }}
                            ></div>
                        </div>
                        <span className="chart-value">{percentages.fire}%</span>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Stats;
