import React, { useState } from 'react';
import { ActionButtons } from './ActionButtons';
import { Pencil, Save, X, RotateCcw } from 'lucide-react';

const RAW_VETERANS_TEXT = `ЛИСТ-ОПИТУВАННЯ ВЕТЕРАНІВ: ПЛАНУВАННЯ 2026

Мета опитування: Зібрати Ваш особистий досвід, оцінку ефективності волейболу сидячи та визначити ключові потреби для сезону 2026 року.

І. Про Вас та Ваш досвід

1. Чи займалися Ви адаптивними видами спорту до волейболу сидячи?
[ ] Так
[ ] Ні (вказати вид: _________)

2. Яку найбільшу перевагу Ви бачите у волейболі сидячи порівняно з іншими видами реабілітації?
[ ] Фізичне відновлення
[ ] Психологічна підтримка
[ ] Нова життєва мета
[ ] Соціалізація

ІІ. Впровадження та Поширення (2026)

3. Що, на Вашу думку, є найбільшим бар’єром для залучення більшої кількості ветеранів у 2026 році? (Оберіть до трьох)
[ ] Брак інформації
[ ] Брак доступних приміщень
[ ] Проблеми з логістикою
[ ] Психологічна складність

4. Яка форма підтримки Вам особисто була б найкориснішою для регулярного відвідування тренувань?
[ ] Компенсація проїзду
[ ] Наявність психолога
[ ] Наявність фізіотерапевта
[ ] Можливість участі у змаганнях`;

export const TabVeterans: React.FC = () => {
  const [content, setContent] = useState(RAW_VETERANS_TEXT);
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState('');

  const isCustom = content !== RAW_VETERANS_TEXT;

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
      setContent(RAW_VETERANS_TEXT);
    }
  };

  return (
    <div className="animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-indigo-700 border-b pb-2 border-indigo-100 inline-block">Опитування Ветеранів (2026)</h2>
                <p className="text-lg text-gray-700 mt-2">
                    Форма опитування для збору зворотного зв'язку та планування сезону 2026.
                </p>
            </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-indigo-100 overflow-hidden relative transition-all duration-300">
             {/* Window Controls Header */}
             <div className="bg-indigo-50 p-4 border-b border-indigo-100 flex items-center justify-between sticky top-0 z-10">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    <span className="ml-2 text-xs text-indigo-400 font-mono hidden sm:inline">Survey_Veterans_2026.txt</span>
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

            <div className="p-6 sm:p-8 min-h-[400px]">
                {isEditing ? (
                    <textarea 
                        className="w-full h-[500px] p-4 font-mono text-sm leading-relaxed text-gray-800 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        placeholder="Введіть текст опитування тут..."
                        autoFocus
                    />
                ) : (
                    <>
                        {isCustom ? (
                            <div className="whitespace-pre-wrap font-sans text-gray-800 text-lg leading-relaxed animate-in fade-in">
                                {content}
                            </div>
                        ) : (
                            <div className="space-y-8 animate-in fade-in">
                                <div className="border-l-4 border-indigo-500 pl-4 py-1 bg-indigo-50/30">
                                    <p className="font-bold text-xl text-indigo-800">ЛИСТ-ОПИТУВАННЯ ВЕТЕРАНІВ: ПЛАНУВАННЯ 2026</p>
                                    <p className="italic text-gray-600 mt-2">
                                        Мета опитування: Зібрати Ваш особистий досвід, оцінку ефективності волейболу сидячи та визначити ключові потреби для сезону 2026 року.
                                    </p>
                                </div>

                                <div>
                                    <h4 className="text-lg font-bold text-gray-800 mb-4 uppercase tracking-wide border-b border-gray-100 pb-2">І. Про Вас та Ваш досвід</h4>
                                    <div className="space-y-6">
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <p className="font-semibold text-gray-900 mb-3">1. Чи займалися Ви адаптивними видами спорту до волейболу сидячи?</p>
                                            <div className="flex flex-col sm:flex-row gap-4 text-gray-700 pl-2">
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Так</label>
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Ні (вказати вид: _________)</label>
                                            </div>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <p className="font-semibold text-gray-900 mb-3">2. Яку найбільшу перевагу Ви бачите у волейболі сидячи порівняно з іншими видами реабілітації?</p>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-700 pl-2">
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Фізичне відновлення</label>
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Психологічна підтримка</label>
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Нова життєва мета</label>
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Соціалізація</label>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-lg font-bold text-gray-800 mb-4 uppercase tracking-wide border-b border-gray-100 pb-2">ІІ. Впровадження та Поширення (2026)</h4>
                                    <div className="space-y-6">
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <p className="font-semibold text-gray-900 mb-3">3. Що, на Вашу думку, є найбільшим бар’єром для залучення більшої кількості ветеранів у 2026 році? (Оберіть до трьох)</p>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-700 pl-2">
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Брак інформації</label>
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Брак доступних приміщень</label>
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Проблеми з логістикою</label>
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Психологічна складність</label>
                                            </div>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <p className="font-semibold text-gray-900 mb-3">4. Яка форма підтримки Вам особисто була б найкориснішою для регулярного відвідування тренувань?</p>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-700 pl-2">
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Компенсація проїзду</label>
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Наявність психолога</label>
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Наявність фізіотерапевта</label>
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Можливість участі у змаганнях</label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>

        <ActionButtons 
            contentId="veterans" 
            rawText={content} 
            fileName="Survey_Veterans_2026.txt" 
        />
    </div>
  );
};