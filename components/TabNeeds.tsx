import React from 'react';
import { BudgetChart } from './BudgetChart';
import { EventCalendar } from './EventCalendar';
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

export const TabNeeds: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="prose max-w-none text-gray-700">
        <h2 className="text-2xl sm:text-3xl font-bold text-indigo-700 mb-4 border-b pb-2 border-indigo-100">Аналітика та Потреби Проєкту (2026)</h2>
        <p className="text-lg mb-6">
          Цей розділ демонструє детальний план та ресурси, необхідні для запуску та підтримки двох стабільних команд у Києві та Дніпрі протягом 2026 року. Наша мета – залучити понад 50 ветеранів до регулярних тренувань, забезпечивши їх усім необхідним для фізичного та психологічного відновлення.
        </p>
      </div>

      {/* Calendar Section */}
      <EventCalendar />

      <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4 text-center">Візуалізація Бюджету на 2026 рік (Ціль: 1 000 000 грн)</h3>

      <div className="max-w-xl mx-auto">
        <BudgetChart />
      </div>

      <div className="overflow-x-auto rounded-xl shadow-sm border border-gray-100 bg-white">
        <div className="p-4 bg-indigo-50 border-b border-indigo-100">
             <h3 className="text-xl font-bold text-indigo-900">І. Детальний Фінансовий Бюджет (2026)</h3>
        </div>
        <table className="min-w-full text-left border-collapse">
          <thead className="bg-white border-b border-gray-100">
            <tr>
              <th className="p-4 font-semibold text-indigo-700 text-sm uppercase tracking-wider">Категорія Витрат</th>
              <th className="p-4 font-semibold text-indigo-700 text-sm uppercase tracking-wider">Опис</th>
              <th className="p-4 font-semibold text-indigo-700 text-sm uppercase tracking-wider text-right">Сума (грн)</th>
              <th className="p-4 font-semibold text-indigo-700 text-sm uppercase tracking-wider text-right">%</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {budgetItems.map((item, idx) => (
              <tr key={idx} className="hover:bg-indigo-50/30 transition-colors">
                <td className="p-4 font-medium text-gray-900">{item.category}</td>
                <td className="p-4 text-gray-600">{item.description}</td>
                <td className="p-4 text-gray-900 font-mono text-right whitespace-nowrap">{item.amount.toLocaleString('uk-UA')}</td>
                <td className="p-4 text-gray-900 text-right">{item.percentage}%</td>
              </tr>
            ))}
            <tr className="bg-indigo-50/80 font-bold text-indigo-900">
              <td className="p-4" colSpan={2}>ВСЬОГО</td>
              <td className="p-4 text-right">1 000 000 грн</td>
              <td className="p-4 text-right">100%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="overflow-x-auto rounded-xl shadow-sm border border-gray-100 bg-white">
        <div className="p-4 bg-indigo-50 border-b border-indigo-100">
            <h3 className="text-xl font-bold text-indigo-900">ІІ. Критичні Нефінансові Потреби (In-Kind Внесок)</h3>
        </div>
        <table className="min-w-full text-left border-collapse">
          <thead className="bg-white border-b border-gray-100">
            <tr>
              <th className="p-4 font-semibold text-indigo-700 text-sm uppercase tracking-wider">Сфера</th>
              <th className="p-4 font-semibold text-indigo-700 text-sm uppercase tracking-wider">Необхідний Ресурс</th>
              <th className="p-4 font-semibold text-indigo-700 text-sm uppercase tracking-wider">Потенційний Партнер</th>
              <th className="p-4 font-semibold text-indigo-700 text-sm uppercase tracking-wider">Вплив</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {inKindItems.map((item, idx) => (
              <tr key={idx} className="hover:bg-indigo-50/30 transition-colors">
                <td className="p-4 font-medium text-gray-900">{item.sphere}</td>
                <td className="p-4 text-gray-600">{item.resource}</td>
                <td className="p-4 text-indigo-600 font-medium">{item.partner}</td>
                <td className="p-4 text-gray-600">{item.impact}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};