import React, { useState, useMemo } from 'react';
import { Search, ChevronLeft, ChevronRight, Terminal } from 'lucide-react';
import { useData } from '../contexts/DataContext';

const LogTable = () => {
    const { events, loading } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 15;

    const filteredEvents = useMemo(() => {
        if (!searchTerm) return events;
        const lower = searchTerm.toLowerCase();
        return events.filter(e =>
            e.EventID?.toString().toLowerCase().includes(lower) ||
            e.TargetUserName?.toLowerCase().includes(lower) ||
            e.IpAddress?.toLowerCase().includes(lower) ||
            e.WorkstationName?.toLowerCase().includes(lower)
        );
    }, [events, searchTerm]);

    const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);
    const currentEvents = filteredEvents.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    if (loading) return <div className="text-neon-dim animate-pulse">Scanning Logs...</div>;

    return (
        <div className="cyber-card w-full">
            <div className="flex items-center justify-between mb-6 border-b border-neon-green/20 pb-4">
                <h3 className="text-lg font-bold text-white tracking-wider flex items-center gap-2">
                    <Terminal size={18} className="text-neon-green" />
                    EVENT TELEMETRY
                </h3>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neon-dim" size={16} />
                    <input
                        type="text"
                        placeholder="FILTER_LOGS..."
                        value={searchTerm}
                        onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                        className="bg-black/50 border border-neon-green/30 rounded text-neon-green pl-10 pr-4 py-1 text-sm font-mono focus:border-neon-green focus:outline-none focus:ring-1 focus:ring-neon-green placeholder-neon-green/30 w-64 uppercase"
                    />
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-neon-green/10 text-neon-green border-b border-neon-green/30">
                        <tr>
                            <th className="p-3 uppercase tracking-wider">Timestamp</th>
                            <th className="p-3 uppercase tracking-wider">Event ID</th>
                            <th className="p-3 uppercase tracking-wider">User</th>
                            <th className="p-3 uppercase tracking-wider">Source IP</th>
                            <th className="p-3 uppercase tracking-wider">Workstation</th>
                            <th className="p-3 uppercase tracking-wider">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neon-green/10">
                        {currentEvents.map((event, idx) => (
                            <tr key={idx} className="hover:bg-neon-green/5 transition-colors group">
                                <td className="p-3 text-neon-dim group-hover:text-neon-green w-48">{event.timestamp?.toLocaleString()}</td>
                                <td className="p-3">
                                    <span className="bg-black border border-neon-green/30 px-2 py-0.5 rounded text-neon-green text-[10px]">
                                        {event.EventID}
                                    </span>
                                </td>
                                <td className="p-3 text-white">{event.TargetUserName || '-'}</td>
                                <td className="p-3 text-neon-blue">{event.IpAddress || '-'}</td>
                                <td className="p-3 text-neon-dim">{event.WorkstationName || '-'}</td>
                                <td className="p-3">
                                    {event.EventID === '4625' ? (
                                        <span className="text-neon-alert font-bold animate-pulse">FAILED</span>
                                    ) : event.EventID === '4624' ? (
                                        <span className="text-neon-green">SUCCESS</span>
                                    ) : (
                                        <span className="text-neon-warning">INFO</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                        {currentEvents.length === 0 && (
                            <tr>
                                <td colSpan="6" className="p-12 text-center text-neon-dim">NO EVENTS FOUND IN BUFFER</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-neon-green/10">
                    <span className="text-xs text-neon-dim font-mono">PAGE {currentPage} / {totalPages}</span>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="cyber-btn disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft size={14} />
                        </button>
                        <button
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className="cyber-btn disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            <ChevronRight size={14} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LogTable;
