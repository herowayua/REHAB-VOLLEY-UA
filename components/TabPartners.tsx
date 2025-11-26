import React, { useState } from 'react';
import { ActionButtons } from './ActionButtons';
import { Pencil, Save, X, RotateCcw, Send, HandHeart } from 'lucide-react';

interface TabPartnersProps {
  onOpenInquiry?: () => void;
}

const RAW_PARTNER_TEXT = `ЛИСТ-ПРОПОЗИЦІЯ: СПІВПРАЦЯ З ПРОЄКТОМ «REHAB VOLLEY UA» (2026)

Проєкт «Rehab Volley UA — Незламна Спільнота України» — це системний шлях до Посттравматичного Розвитку (PTG) ветеранів через командну гру у волейбол сидячи. Наша місія – відновити внутрішні ресурси, соціальні зв'язки та ідентичність героїв у 2026 році.

Ключовий Запит:
Ми шукаємо стратегічне партнерство, спрямоване на фінансування ключових статей бюджету на 2026 рік (Персонал, Інфраструктура) або надання критичних In-Kind ресурсів (Логістика, Спортивні Зали).

Ваше Соціальне ROI (Return on Investment):

1. Потужний PR та Медіа: Ваш бренд інтегрується в історію Посттравматичного Розвитку, отримуючи позитивне та широке висвітлення (4 публічні заходи/турніри у 2026 році).

2. Прямий Вплив на Націю: Ви стаєте творцем НОВИХ ЛІДЕРІВ та долучаєтеся до відновлення героїв, що є запорукою стійкості Української Нації.`;

export const TabPartners: React.FC<TabPartnersProps> = ({ onOpenInquiry }) => {
  const [content, setContent] = useState(RAW_PARTNER_TEXT);
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState('');

  const isCustom = content !== RAW_PARTNER_TEXT;

  const handleEditStart = () => {
    setEditValue(content);
    setIsEditing(true);
  };

  const handleSave = () => {
    setContent(editValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleReset = () => {
    if (window.confirm('Відновити оригінальний текст? Ваші зміни будуть втрачені.')) {
      setContent(RAW_PARTNER_TEXT);
    }
  };

  return (
    <div className="animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-indigo-700 border-b pb-2 border-indigo-100 inline-block">Пропозиція про Співпрацю (2026)</h2>
                <p className="text-lg text-gray-700 mt-2">
                    Цей лист-пропозиція сформований для стратегічних партнерів та спонсорів на 2026 рік.
                </p>
            </div>
            {onOpenInquiry && (
              <button 
                onClick={onOpenInquiry}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2 whitespace-nowrap"
              >
                <Send size={18} /> Надіслати Запит Партнера
              </button>
            )}
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-indigo-100 overflow-hidden relative transition-all duration-300">
            {/* Window Controls Header */}
            <div className="bg-indigo-50 p-4 border-b border-indigo-100 flex items-center justify-between sticky top-0 z-10">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    <span className="ml-2 text-xs text-indigo-400 font-mono hidden sm:inline">Proposal_Partners_2026.txt</span>
                </div>
                
                <div className="flex items-center gap-2">
                    {isEditing ? (
                        <>
                            <button 
                                onClick={handleCancel}
                                className="flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium text-gray-600 hover:bg-white hover:text-gray-900 transition-colors"
                            >
                                <X size={16} /> <span className="hidden sm:inline">Скасувати</span>
                            </button>
                            <button 
                                onClick={handleSave}
                                className="flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm transition-colors"
                            >
                                <Save size={16} /> <span className="hidden sm:inline">Зберегти</span>
                            </button>
                        </>
                    ) : (
                        <>
                            {isCustom && (
                                <button 
                                    onClick={handleReset}
                                    className="flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors mr-2"
                                    title="Скинути зміни"
                                >
                                    <RotateCcw size={16} /> <span className="hidden sm:inline">Скинути</span>
                                </button>
                            )}
                            <button 
                                onClick={handleEditStart}
                                className="flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium text-indigo-600 hover:bg-indigo-100 transition-colors"
                            >
                                <Pencil size={16} /> Редагувати
                            </button>
                        </>
                    )}
                </div>
            </div>
            
            <div className="p-6 sm:p-8 bg-white min-h-[400px]">
                {isEditing ? (
                    <textarea 
                        className="w-full h-[500px] p-4 font-mono text-sm leading-relaxed text-gray-800 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        placeholder="Введіть текст пропозиції тут..."
                        autoFocus
                    />
                ) : (
                    <>
                        {isCustom ? (
                            <div className="whitespace-pre-wrap font-sans text-gray-800 text-lg leading-relaxed animate-in fade-in">
                                {content}
                            </div>
                        ) : (
                            <div className="text-gray-800 text-lg leading-relaxed space-y-6 animate-in fade-in">
                                <div>
                                    <p className="font-bold text-indigo-800 text-xl mb-4">ЛИСТ-ПРОПОЗИЦІЯ: СПІВПРАЦЯ З ПРОЄКТОМ «REHAB VOLLEY UA» (2026)</p>
                                    <p>
                                        Проєкт «Rehab Volley UA — Незламна Спільнота України» — це системний шлях до <strong>Посттравматичного Розвитку (PTG)</strong> ветеранів через командну гру у волейбол сидячи. Наша місія – відновити внутрішні ресурси, соціальні зв'язки та ідентичність героїв у 2026 році.
                                    </p>
                                </div>

                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg">Ключовий Запит</h3>
                                    <p className="mt-2 text-gray-700">
                                        Ми шукаємо стратегічне партнерство, спрямоване на фінансування ключових статей бюджету на 2026 рік (Персонал, Інфраструктура) або надання критичних In-Kind ресурсів (Логістика, Спортивні Зали).
                                    </p>
                                </div>

                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg">Ваше Соціальне ROI (Return on Investment)</h3>
                                    <ul className="mt-2 space-y-3 list-disc pl-5 text-gray-700">
                                        <li>
                                            <strong className="text-gray-900">Потужний PR та Медіа:</strong> Ваш бренд інтегрується в історію Посттравматичного Розвитку, отримуючи позитивне та широке висвітлення (4 публічні заходи/турніри у 2026 році).
                                        </li>
                                        <li>
                                            <strong className="text-gray-900">Прямий Вплив на Націю:</strong> Ви стаєте творцем <strong>НОВИХ ЛІДЕРІВ</strong> та долучаєтеся до відновлення героїв, що є запорукою стійкості Української Нації.
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>

        {onOpenInquiry && (
          <div className="mt-8 bg-indigo-50 border border-indigo-100 rounded-xl p-8 text-center shadow-sm">
             <div className="inline-flex items-center justify-center p-3 bg-indigo-100 text-indigo-600 rounded-full mb-4">
                <HandHeart size={32} />
             </div>
             <h3 className="text-xl font-bold text-indigo-900 mb-2">Зацікавила співпраця?</h3>
             <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
               Ми відкриті до обговорення будь-яких форматів партнерства. Заповніть коротку форму, і ми зв'яжемося з вами найближчим часом.
             </p>
             <button 
                onClick={onOpenInquiry}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 inline-flex items-center gap-2 transform hover:-translate-y-0.5"
              >
                <Send size={20} /> Стати Партнером
              </button>
          </div>
        )}

        <ActionButtons 
            contentId="partners" 
            rawText={content} 
            fileName="Proposal_Partners_2026.txt" 
        />
    </div>
  );
};