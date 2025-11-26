import React, { useState } from 'react';
import { ActionButtons } from './ActionButtons';
import { Pencil, Save, X, RotateCcw } from 'lucide-react';

const RAW_EXPERTS_TEXT = `ЛИСТ-ОПИТУВАННЯ ФАХІВЦІВ: ЕКСПЕРТИЗА (СЕЗОН 2026)

Цільова аудиторія: Реабілітологи, Фізіотерапевти, Психологи (спеціалізація: ПТСР, PTG), Тренери.

І. Методологія та Ефективність

1. З Вашої професійної точки зору, який потенціал волейболу сидячи для фізичної реабілітації ветеранів з ампутаціями (з акцентом на розвиток корпусу та координацію)?
[ ] Високий
[ ] Середній
[ ] Низький

2. Наскільки командна гра сприяє Посттравматичному Розвитку (PTG), порівняно з індивідуальною терапією?
[ ] Ключовий фактор
[ ] Додатковий ефективний інструмент
[ ] Незначний вплив

ІІ. Потреба в Експертизі та Навчання (2026)

3. Які теми Ви вважаєте критично важливими для навчання тренерів, які працюють з ветеранами у 2026 році? (Оберіть до трьох)
[ ] Психологічні основи роботи з ПТСР
[ ] Специфіка тренувань з протезами
[ ] Спортивна дієтологія
[ ] Формування командної взаємодії

4. Чи готові Ви або Ваша установа надати Про-боно (безкоштовні) тренінги або супервізію для нашої тренерської команди?
[ ] Так, готові
[ ] Готові розглянути співпрацю
[ ] На жаль, ні`;

export const TabExperts: React.FC = () => {
  const [content, setContent] = useState(RAW_EXPERTS_TEXT);
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState('');

  const isCustom = content !== RAW_EXPERTS_TEXT;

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
      setContent(RAW_EXPERTS_TEXT);
    }
  };

  return (
    <div className="animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-indigo-700 border-b pb-2 border-indigo-100 inline-block">Опитування Фахівців (2026)</h2>
                <p className="text-lg text-gray-700 mt-2">
                    Запитання для реабілітологів, психологів та тренерів для підготовки сезону 2026.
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
                    <span className="ml-2 text-xs text-indigo-400 font-mono hidden sm:inline">Survey_Experts_2026.txt</span>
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
                                    <p className="font-bold text-xl text-indigo-800">ЛИСТ-ОПИТУВАННЯ ФАХІВЦІВ: ЕКСПЕРТИЗА (СЕЗОН 2026)</p>
                                    <p className="italic text-gray-600 mt-2">
                                        Цільова аудиторія: Реабілітологи, Фізіотерапевти, Психологи (спеціалізація: ПТСР, PTG), Тренери.
                                    </p>
                                </div>

                                <div>
                                    <h4 className="text-lg font-bold text-gray-800 mb-4 uppercase tracking-wide border-b border-gray-100 pb-2">І. Методологія та Ефективність</h4>
                                    <div className="space-y-6">
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <p className="font-semibold text-gray-900 mb-3">1. З Вашої професійної точки зору, який потенціал волейболу сидячи для фізичної реабілітації ветеранів з ампутаціями (з акцентом на розвиток корпусу та координацію)?</p>
                                            <div className="flex flex-col sm:flex-row gap-4 text-gray-700 pl-2">
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Високий</label>
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Середній</label>
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Низький</label>
                                            </div>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <p className="font-semibold text-gray-900 mb-3">2. Наскільки командна гра сприяє Посттравматичному Розвитку (PTG), порівняно з індивідуальною терапією?</p>
                                            <div className="flex flex-col gap-3 text-gray-700 pl-2">
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Ключовий фактор</label>
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Додатковий ефективний інструмент</label>
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Незначний вплив</label>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-lg font-bold text-gray-800 mb-4 uppercase tracking-wide border-b border-gray-100 pb-2">ІІ. Потреба в Експертизі та Навчання (2026)</h4>
                                    <div className="space-y-6">
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <p className="font-semibold text-gray-900 mb-3">3. Які теми Ви вважаєте критично важливими для навчання тренерів, які працюють з ветеранами у 2026 році? (Оберіть до трьох)</p>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700 pl-2">
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Психологічні основи роботи з ПТСР</label>
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Специфіка тренувань з протезами</label>
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Спортивна дієтологія</label>
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Формування командної взаємодії</label>
                                            </div>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <p className="font-semibold text-gray-900 mb-3">4. Чи готові Ви або Ваша установа надати Про-боно (безкоштовні) тренінги або супервізію для нашої тренерської команди?</p>
                                            <div className="flex flex-col sm:flex-row gap-4 text-gray-700 pl-2">
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Так, готові</label>
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> Готові розглянути співпрацю</label>
                                                <label className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-indigo-300 rounded flex-shrink-0"></div> На жаль, ні</label>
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
            contentId="experts" 
            rawText={content} 
            fileName="Survey_Experts_2026.txt" 
        />
    </div>
  );
};