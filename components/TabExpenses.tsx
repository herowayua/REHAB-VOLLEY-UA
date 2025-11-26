import React from 'react';
import { BudgetItem, InKindItem } from '../types';

const budgetItems: BudgetItem[] = [
  { category: 'I. Персонал', description: 'Оплата 2-х тренерів, 2-х фіз. терапевтів (Київ/Дніпро, часткова зайнятість).', amount: 360000, percentage: 36 },
  { category: 'II. Оренда та Інфраструктура', description: 'Оренда 2-х залів (3 рази/тиждень), комунальні послуги.', amount: 240000, percentage: 24 },
  { category: 'III. Обладнання та Інвентар', description: 'Сітки, м\'ячі, спец. покриття (парафлор), форма (20 комплектів).', amount: 150000, percentage: 15 },
  { category: 'IV. Логістика та Змагання', description: 'Спеціалізований транспорт, виїзди на змагання (4 публічні заходи).', amount: 100000, percentage: 10 },
  { category: 'V. PR та Адмін. Витрати', description: 'PR-модуль (130 000) + Адмін. (20 000).', amount: 150000, percentage: 15 },
];

const inKindItems: InKindItem[] = [
  { sphere: 'ІНФРАСТРУКТУРА', resource: 'Доступні приміщення для тренувань (зали 20х12 м) на пільгових умовах.', partner: 'ОМС Києва/Дніпра, Комунальні СК, Університети', impact: 'Економія 240 000 грн (оренда), забезпечення безперервності тренувань.' },
  { sphere: 'ЛОГІСТИКА', resource: '"Соціальне таксі" / мікроавтобуси для перевезення ветеранів 3 рази/тиждень.', partner: 'Логістичні компанії, Місцеві Служби Соц. Таксі', impact: 'Зняття найбільшого бар’єра для участі ветеранів (проблеми з доїздом).' },
];

export const TabExpenses: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-indigo-50">
        <h2 className="text-2xl font-bold text-indigo-900 mb-2">Деталізація Витрат</h2>
        <p className="text-gray-600">Прозорий бюджет та потреби у натуральній формі для реалізації сезону 2026.</p>
      </div>

      <div className="overflow-x-auto rounded-xl shadow-sm border border-gray-100 bg-white">
        <div className="p-4 bg-indigo-50 border-b border-indigo-100 flex justify-between items-center">
             <h3 className="text-lg font-bold text-indigo-900">І. Фінансовий Бюджет</h3>
             <span className="text-xs font-mono bg-white text-indigo-600 px-2 py-1 rounded border border-indigo-200">UAH</span>
        </div>
        <table className="min-w-full text-left border-collapse">
          <thead className="bg-white border-b border-gray-100">
            <tr>
              <th className="p-4 font-semibold text-indigo-700 text-sm uppercase tracking-wider">Категорія Витрат</th>
              <th className="p-4 font-semibold text-indigo-700 text-sm uppercase tracking-wider">Опис</th>
              <th className="p-4 font-semibold text-indigo-700 text-sm uppercase tracking-wider text-right">Сума</th>
              <th className="p-4 font-semibold text-indigo-700 text-sm uppercase tracking-wider text-right">%</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {budgetItems.map((item, idx) => (
              <tr key={idx} className="hover:bg-indigo-50/30 transition-colors">
                <td className="p-4 font-medium text-gray-900">{item.category}</td>
                <td className="p-4 text-gray-600 text-sm">{item.description}</td>
                <td className="p-4 text-gray-900 font-mono text-right whitespace-nowrap">{item.amount.toLocaleString('uk-UA')}</td>
                <td className="p-4 text-gray-900 text-right">{item.percentage}%</td>
              </tr>
            ))}
            <tr className="bg-slate-50 font-bold text-slate-900">
              <td className="p-4" colSpan={2}>ВСЬОГО</td>
              <td className="p-4 text-right">1 000 000</td>
              <td className="p-4 text-right">100%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="overflow-x-auto rounded-xl shadow-sm border border-gray-100 bg-white">
        <div className="p-4 bg-amber-50 border-b border-amber-100">
            <h3 className="text-lg font-bold text-amber-900">ІІ. In-Kind Потреби (Нефінансові)</h3>
        </div>
        <table className="min-w-full text-left border-collapse">
          <thead className="bg-white border-b border-gray-100">
            <tr>
              <th className="p-4 font-semibold text-gray-700 text-sm uppercase tracking-wider">Сфера</th>
              <th className="p-4 font-semibold text-gray-700 text-sm uppercase tracking-wider">Необхідний Ресурс</th>
              <th className="p-4 font-semibold text-gray-700 text-sm uppercase tracking-wider">Потенційний Партнер</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {inKindItems.map((item, idx) => (
              <tr key={idx} className="hover:bg-amber-50/30 transition-colors">
                <td className="p-4 font-medium text-gray-900">{item.sphere}</td>
                <td className="p-4 text-gray-600 text-sm">{item.resource}</td>
                <td className="p-4 text-indigo-600 font-medium text-sm">{item.partner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};