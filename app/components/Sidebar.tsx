import React from 'react';

const Sidebar = () => {
    const menuItems = [
        { icon: 'bar-chart', label: 'UI ANALYZER', active: true },
        { icon: 'file-text', label: 'BRIEFA', active: false },
        { icon: 'git-merge', label: 'DIAGRAMA', active: false },
        { icon: 'flask', label: 'EXPERIMENTOSA', active: false },
        { icon: 'check-square', label: 'EQC', active: false },
    ];

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-[#0A0A0A] border-r border-[#1F1F1F] flex flex-col z-50">
            {/* Logo Area */}
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">A</span>
                </div>
                <span className="text-white font-bold tracking-wider text-sm">PRO_ANALYZER</span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-8">
                <ul className="space-y-2">
                    {menuItems.map((item) => (
                        <li key={item.label}>
                            <button
                                className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg text-xs font-bold tracking-wider transition-all
                  ${item.active
                                        ? 'bg-[#0f172a] text-[#38bdf8] border-r-2 border-[#38bdf8]'
                                        : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
                                    }`}
                            >
                                {/* Simple icon placeholders */}
                                <div className={`w-4 h-4 ${item.active ? 'bg-current' : 'border border-current'} rounded-sm opacity-70`} />
                                {item.label}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Bottom Actions */}
            <div className="p-6 border-t border-[#1F1F1F]">
                <div className="space-y-4">
                    <div className="text-xs font-bold text-gray-600 cursor-pointer hover:text-white flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border border-gray-600 flex items-center justify-center">?</span>
                        SOPORTE
                    </div>
                    <div className="text-xs font-bold text-gray-600 cursor-pointer hover:text-white flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border border-gray-600 flex items-center justify-center">⚙</span>
                        CONFIGURACIÓN
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
