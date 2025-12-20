import React, { useState } from 'react';
import { LayoutDashboard, Activity, Map, FileText, Menu, X, Shield } from 'lucide-react';

const Layout = ({ children, activeTab, setActiveTab }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const menuItems = [
        { id: 'overview', label: 'SYSTEM OVERVIEW', icon: LayoutDashboard },
        { id: 'timeline', label: 'ATTACK TIMELINE', icon: Activity },
        { id: 'map', label: 'THREAT MAP', icon: Map },
        { id: 'logs', label: 'ACCESS LOGS', icon: FileText },
    ];

    return (
        <div className="flex h-screen bg-black text-neon-green overflow-hidden selection:bg-neon-green selection:text-black">
            {/* Sidebar */}
            <aside
                className={`fixed md:relative z-20 h-full bg-cyber-dark border-r border-neon-green/20 transition-all duration-300 flex flex-col ${isSidebarOpen ? 'w-72' : 'w-20'
                    } ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
            >
                <div className="h-16 flex items-center justify-between px-6 border-b border-neon-green/20">
                    {isSidebarOpen && (
                        <div className="flex items-center gap-2 text-neon-green animate-pulse">
                            <Shield size={24} />
                            <h1 className="text-lg font-bold tracking-widest">CYBER<span className="text-white">DASH</span></h1>
                        </div>
                    )}
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="p-2 hover:bg-neon-green/10 rounded transition-colors text-neon-green"
                    >
                        {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                <nav className="p-4 space-y-2 flex-1">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeTab === item.id;
                        return (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`flex items-center w-full p-3 transition-all duration-200 group ${isActive
                                        ? 'bg-neon-green/10 border-r-2 border-neon-green text-neon-green shadow-[0_0_10px_rgba(0,255,65,0.1)]'
                                        : 'text-neon-dim hover:text-neon-green hover:bg-neon-green/5'
                                    }`}
                            >
                                <Icon size={20} className={isActive ? 'drop-shadow-[0_0_5px_rgba(0,255,65,0.5)]' : ''} />
                                {isSidebarOpen && <span className="ml-4 font-mono tracking-wider text-sm">{item.label}</span>}
                            </button>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-neon-green/20 text-xs text-neon-dim font-mono text-center">
                    {isSidebarOpen && "SECURE CONNECTION ESTABLISHED"}
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-full overflow-hidden relative">
                {/* Mobile Header */}
                <header className="md:hidden flex items-center p-4 bg-cyber-dark border-b border-neon-green/20">
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="mr-4 text-neon-green"
                    >
                        <Menu size={24} />
                    </button>
                    <h1 className="text-lg font-bold text-neon-green tracking-widest">CYBERDASH</h1>
                </header>

                <div className="flex-1 overflow-auto p-6 scroll-smooth">
                    <div className="max-w-[1600px] mx-auto space-y-6">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Layout;
