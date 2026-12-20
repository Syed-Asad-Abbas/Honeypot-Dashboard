import React, { useMemo } from 'react';
import { ShieldAlert, ShieldCheck, Terminal, AlertTriangle } from 'lucide-react';
import { useData } from '../contexts/DataContext';

const MetricCard = ({ title, value, icon, colorClass, borderColorClass }) => {
    const Icon = icon;
    return (
    <div className={`cyber-card flex items-center justify-between group hover:bg-opacity-80 transition-all duration-300 ${borderColorClass}`}>
        <div>
            <h3 className="text-neon-dim text-xs tracking-widest uppercase mb-2 font-bold">{title}</h3>
            <p className={`text-3xl font-bold font-mono ${colorClass} drop-shadow-[0_0_5px_rgba(0,255,0,0.3)]`}>
                {value}
            </p>
        </div>
        <div className={`p-3 bg-black/50 rounded border ${borderColorClass} group-hover:scale-110 transition-transform duration-300`}>
            <Icon size={28} className={colorClass} />
        </div>
    </div>
);
};

const Overview = () => {
    const { events, loading } = useData();

    const metrics = useMemo(() => {
        if (loading || !events.length) return null;

        return {
            total: events.filter(e => e.EventID === '4625').length,
            compromises: events.filter(e => e.EventID === '4624').length,
            malicious: events.filter(e => e.EventID === '4688' && e.Status === 'Malicious').length,
            privEsc: events.filter(e => e.EventID === '4672').length,
        };
    }, [events, loading]);

    if (loading) return <div className="text-neon-dim animate-pulse">INITIALIZING TELEMETRY...</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-neon-green/20 pb-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-widest text-white">SYSTEM STATUS</h2>
                    <p className="text-neon-dim text-sm">REAL-TIME MONITORING ACTIVE</p>
                </div>
                <div className="text-right">
                    <div className="text-neon-green font-mono text-sm">{new Date().toLocaleTimeString()}</div>
                    <div className="text-xs text-neon-dim uppercase">Live Feed</div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard
                    title="Login Failures (RDP)"
                    value={metrics?.total || 0}
                    icon={ShieldAlert}
                    colorClass="text-neon-alert"
                    borderColorClass="border-neon-alert/30 text-neon-alert"
                />
                <MetricCard
                    title="Successful Logins"
                    value={metrics?.compromises || 0}
                    icon={ShieldCheck}
                    colorClass="text-neon-green"
                    borderColorClass="border-neon-green/30 text-neon-green"
                />
                <MetricCard
                    title="Malicious Executions"
                    value={metrics?.malicious || 0}
                    icon={Terminal}
                    colorClass="text-neon-alert"
                    borderColorClass="border-neon-alert/30 text-neon-alert"
                />
                <MetricCard
                    title="Privilege Escalations"
                    value={metrics?.privEsc || 0}
                    icon={AlertTriangle}
                    colorClass="text-neon-warning"
                    borderColorClass="border-neon-warning/30 text-neon-warning"
                />
            </div>
        </div>
    );
};

export default Overview;
