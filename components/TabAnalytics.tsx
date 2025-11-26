import React from 'react';
import { BudgetChart } from './BudgetChart';
import { EventCalendar } from './EventCalendar';
import { Target, TrendingUp, Wallet, CheckCircle2, Users, Trophy, MapPin } from 'lucide-react';

export const TabAnalytics: React.FC = () => {
  const GOAL = 1000000;
  const RAISED = 350000;
  const PERCENTAGE = Math.round((RAISED / GOAL) * 100);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-indigo-50">
        <h2 className="text-2xl font-bold text-indigo-900 mb-2">Аналітична Панель (2026)</h2>
        <p className="text-gray-600">Ключові показники ефективності проєкту, календар подій та фінансова інфографіка.</p>
      </div>

      <EventCalendar />

      {/* Success Metric Dashboard */}
      <div className="bg-gradient-to-br from-white to-indigo-50/50 rounded-2xl shadow-md border border-indigo-100 p-6 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-6 gap-4 relative z-10">
          <div>
             <h3 className="text-indigo-900/70 font-bold text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
               <Target size={16} className="text-indigo-500" /> Статус Виконання Бюджету
             </h3>
             <div className="flex items-baseline gap-3 flex-wrap">
               <span className="text-4xl sm:text-5xl font-extrabold text-indigo-700 tracking-tight">{RAISED.toLocaleString('uk-UA')}</span>
               <span className="text-xl text-gray-500 font-medium">/ {GOAL.toLocaleString('uk-UA')} грн</span>
             </div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm shadow-sm border border-indigo-50 px-4 py-2 rounded-xl flex items-center gap-3">
             <div className="flex flex-col items-end">
                <span className="text-xs text-gray-500 font-semibold uppercase">Прогрес</span>
                <span className="text-2xl font-bold text-green-600 leading-none">{PERCENTAGE}%</span>
             </div>
             <div className="bg-green-100 p-2 rounded-lg text-green-600">
                <TrendingUp size={24} />
             </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative h-6 bg-gray-200 rounded-full overflow-hidden shadow-inner mb-4">
          <div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-600 to-indigo-400 rounded-full transition-all duration-1000 ease-out shadow-[0_2px_10px_rgba(79,70,229,0.3)]"
            style={{ width: `${PERCENTAGE}%` }}
          >
            <div className="absolute inset-0 bg-white/20 animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite]"></div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between text-sm font-medium text-gray-600 gap-2">
          <span className="flex items-center gap-2"><Wallet size={16} className="text-indigo-400"/> Залучено: {RAISED.toLocaleString('uk-UA')} грн</span>
          <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-gray-400"/> Залишок потреби: {(GOAL - RAISED).toLocaleString('uk-UA')} грн</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-indigo-50">
           <h3 className="text-lg font-bold text-gray-800 mb-6 text-center">Розподіл Коштів</h3>
           <div className="h-[300px]">
             <BudgetChart />
           </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-indigo-50 flex flex-col justify-center text-center space-y-6">
            <div className="flex flex-col items-center">
                <div className="p-4 bg-indigo-50 rounded-full text-indigo-600 mb-4">
                    <Users size={32} />
                </div>
                <h3 className="text-3xl font-bold text-gray-800">50+</h3>
                <p className="text-gray-500 font-medium">Ветеранів у програмі</p>
            </div>
            
            <div className="w-full h-px bg-gray-100"></div>
            
            <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col items-center">
                    <div className="mb-2 text-amber-500"><MapPin size={24} /></div>
                    <span className="block text-2xl font-bold text-indigo-700">2</span>
                    <span className="text-xs text-gray-500 uppercase font-semibold">Міста (Київ/Дніпро)</span>
                </div>
                <div className="flex flex-col items-center">
                    <div className="mb-2 text-indigo-500"><Trophy size={24} /></div>
                    <span className="block text-2xl font-bold text-indigo-700">4</span>
                    <span className="text-xs text-gray-500 uppercase font-semibold">Турніри 2026</span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};