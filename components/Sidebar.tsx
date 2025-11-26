import React, { useState } from 'react';
import { TabType } from '../types';
import { 
  Users, 
  HandHeart, 
  Wallet, 
  ChevronDown, 
  ChevronRight,
  ClipboardList,
  LayoutDashboard,
  Activity,
  CalendarDays
} from 'lucide-react';

interface SidebarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  isOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange, isOpen, onCloseMobile }) => {
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['ANALYTICS', 'SURVEYS', 'FUNDING', 'EXPENSES']);

  const toggleGroup = (group: string) => {
    setExpandedGroups(prev => 
      prev.includes(group) ? prev.filter(g => g !== group) : [...prev, group]
    );
  };

  const navGroups = [
    {
      id: 'ANALYTICS',
      label: 'Аналітика',
      icon: LayoutDashboard,
      items: [
        { id: TabType.ANALYTICS_GENERAL, label: 'Дашборд та Календар' }
      ]
    },
    {
      id: 'SURVEYS',
      label: 'Анкети',
      icon: ClipboardList,
      items: [
        { id: TabType.SURVEY_VETERANS, label: 'Для Ветеранів' },
        { id: TabType.SURVEY_EXPERTS, label: 'Для Фахівців' }
      ]
    },
    {
      id: 'FUNDING',
      label: 'Фінансування',
      icon: HandHeart,
      items: [
        { id: TabType.FUNDING_PARTNERS, label: 'Партнери та Донори' },
        { id: TabType.FUNDING_GRANTS, label: 'Грантові Програми' }
      ]
    },
    {
      id: 'EXPENSES',
      label: 'Витрати',
      icon: Wallet,
      items: [
        { id: TabType.EXPENSES_GENERAL, label: 'Бюджет та Кошторис' }
      ]
    },
    {
      id: 'TEAM',
      label: 'Співробітники',
      icon: Users,
      items: [
        { id: TabType.TEAM_GENERAL, label: 'Наша Команда' }
      ]
    }
  ];

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onCloseMobile}
      />

      <aside className={`
        fixed top-0 left-0 bottom-0 z-50 w-72 bg-slate-900 text-slate-100 shadow-2xl transition-transform duration-300 ease-in-out overflow-y-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 border-b border-slate-700 bg-slate-950 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <Activity size={24} />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">REHAB VOLLEY</h1>
              <p className="text-xs text-slate-400 uppercase tracking-wider">Незламна Спільнота</p>
            </div>
          </div>
        </div>

        <div className="p-4 space-y-2">
          {navGroups.map(group => {
            const Icon = group.icon;
            const isExpanded = expandedGroups.includes(group.id);
            const hasActiveChild = group.items.some(item => item.id === activeTab);

            return (
              <div key={group.id} className="mb-2">
                <button 
                  onClick={() => toggleGroup(group.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors duration-200 ${
                    hasActiveChild ? 'bg-indigo-900/40 text-indigo-200' : 'hover:bg-slate-800 text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3 font-semibold">
                    <Icon size={20} />
                    <span>{group.label}</span>
                  </div>
                  {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                </button>

                <div className={`mt-1 ml-4 space-y-1 overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  {group.items.map(item => (
                    <button
                      key={item.id}
                      onClick={() => {
                        onTabChange(item.id);
                        if (window.innerWidth < 768) onCloseMobile();
                      }}
                      className={`w-full text-left p-2 pl-9 rounded-md text-sm transition-colors border-l-2 ${
                        activeTab === item.id 
                          ? 'bg-indigo-600 text-white font-medium shadow-md border-indigo-400' 
                          : 'border-transparent text-slate-400 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="p-6 border-t border-slate-800 mt-auto text-center">
           <div className="bg-slate-800/50 rounded-lg p-3">
              <p className="text-xs text-slate-400 font-mono">HR Panel 2026</p>
              <p className="text-[10px] text-slate-500 mt-1">v2.1 Stable</p>
           </div>
        </div>
      </aside>
    </>
  );
};