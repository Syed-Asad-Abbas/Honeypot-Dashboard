import React, { useMemo } from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend
} from 'recharts';
import { useData } from '../contexts/DataContext';

const AttackTimeline = () => {
    const { events, loading } = useData();

    const chartData = useMemo(() => {
        if (!events.length) return [];

        const counts = {};
        events.forEach(event => {
            if (!event.timestamp) return;
            const date = new Date(event.timestamp);
            date.setMinutes(0, 0, 0);
            const key = date.toISOString();

            if (!counts[key]) counts[key] = 0;
            counts[key]++;
        });

        return Object.entries(counts)
            .map(([time, count]) => ({
                timestamp: new Date(time).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit' }),
                rawTime: new Date(time),
                count
            }))
            .sort((a, b) => a.rawTime - b.rawTime);
    }, [events]);

    if (loading) return <div className="text-neon-dim">Loading Chart...</div>;

    return (
        <div className="cyber-card h-[400px]">
            <h3 className="text-lg font-bold mb-4 text-white tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 bg-neon-green rounded-full animate-pulse"></span>
                ATTACK VOLUME
            </h3>
            <div className="h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={chartData}
                        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#00ff41" strokeOpacity={0.1} />
                        <XAxis
                            dataKey="timestamp"
                            stroke="#008F11"
                            tick={{ fill: '#008F11', fontSize: 12, fontFamily: 'monospace' }}
                            tickLine={{ stroke: '#008F11' }}
                        />
                        <YAxis
                            stroke="#008F11"
                            tick={{ fill: '#008F11', fontSize: 12, fontFamily: 'monospace' }}
                            tickLine={{ stroke: '#008F11' }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#050505',
                                borderColor: '#00ff41',
                                color: '#00ff41',
                                fontFamily: 'monospace'
                            }}
                            itemStyle={{ color: '#00ff41' }}
                            cursor={{ stroke: '#00ff41', strokeWidth: 1 }}
                        />
                        <Legend wrapperStyle={{ color: '#00ff41' }} />
                        <Line
                            type="step"
                            dataKey="count"
                            stroke="#00ff41"
                            strokeWidth={2}
                            dot={false}
                            activeDot={{ r: 6, fill: '#00ff41', stroke: '#000' }}
                            name="Security Events"
                            animationDuration={2000}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default AttackTimeline;
