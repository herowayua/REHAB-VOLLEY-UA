import React from 'react';
import { Calendar as CalendarIcon, MapPin } from 'lucide-react';

interface Event {
  id: number;
  month: string;
  day: string;
  title: string;
  location: string;
  type: 'Training' | 'Tournament' | 'Camp' | 'Media';
}

const events: Event[] = [
  { id: 1, month: 'СІЧ', day: '15', title: 'Старт тренувального сезону', location: 'Київ, СК "Сокіл"', type: 'Training' },
  { id: 2, month: 'БЕР', day: '10', title: 'Відкрите тренування для ЗМІ', location: 'Дніпро, "Олімпійські резерви"', type: 'Media' },
  { id: 3, month: 'ТРА', day: '24', title: 'Регіональний турнір "Кубок Незламних"', location: 'Київ', type: 'Tournament' },
  { id: 4, month: 'СЕР', day: '05', title: 'Літній реабілітаційний кемп', location: 'Карпати', type: 'Camp' },
  { id: 5, month: 'ЖОВ', day: '14', title: 'Фінал Кубку Захисників', location: 'Київ', type: 'Tournament' },
  { id: 6, month: 'ГРУ', day: '20', title: 'Підсумкова гала-зустріч', location: 'Онлайн / Київ', type: 'Media' },
];

export const EventCalendar: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-indigo-100 overflow-hidden mb-8">
      <div className="p-4 bg-indigo-50 border-b border-indigo-100 flex items-center gap-2">
        <CalendarIcon className="text-indigo-600" size={20} />
        <h3 className="font-bold text-indigo-900">Графік Активності 2026</h3>
      </div>
      
      <div className="p-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <div key={event.id} className="flex items-start gap-3 p-3 rounded-lg border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all group cursor-default">
            <div className="flex flex-col items-center justify-center bg-indigo-100 text-indigo-700 rounded-lg min-w-[3.5rem] h-[3.5rem] shadow-sm">
              <span className="text-[10px] font-bold uppercase tracking-wider">{event.month}</span>
              <span className="text-xl font-bold leading-none">{event.day}</span>
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-gray-800 text-sm group-hover:text-indigo-700 transition-colors truncate" title={event.title}>{event.title}</h4>
              <div className="flex items-center gap-1 mt-1 text-xs text-gray-500 truncate">
                <MapPin size={12} className="flex-shrink-0" /> <span className="truncate">{event.location}</span>
              </div>
              <div className="mt-2">
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium border ${
                  event.type === 'Tournament' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                  event.type === 'Training' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                  event.type === 'Camp' ? 'bg-green-50 text-green-700 border-green-100' :
                  'bg-gray-50 text-gray-700 border-gray-100'
                }`}>
                  {event.type === 'Tournament' ? 'Турнір' :
                   event.type === 'Training' ? 'Тренування' :
                   event.type === 'Camp' ? 'Табір' : 'Подія'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};