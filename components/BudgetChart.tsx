import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const data = [
  { name: 'I. Персонал', value: 360000, fullLabel: 'I. Персонал (36%)' },
  { name: 'II. Оренда', value: 240000, fullLabel: 'II. Оренда та Інфраструктура (24%)' },
  { name: 'III. Обладнання', value: 150000, fullLabel: 'III. Обладнання та Інвентар (15%)' },
  { name: 'IV. Логістика', value: 100000, fullLabel: 'IV. Логістика та Змагання (10%)' },
  { name: 'V. PR та Адмін', value: 150000, fullLabel: 'V. PR та Адмін. Витрати (15%)' },
];

const COLORS = ['#4F46E5', '#6366F1', '#818CF8', '#A5B4FC', '#C7D2FE'];

export const BudgetChart: React.FC = () => {
  return (
    <div className="w-full h-[350px] bg-white rounded-xl p-4">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            fill="#8884d8"
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={2} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value: number) => `${value.toLocaleString('uk-UA')} грн`}
            contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e0e7ff', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Legend 
            verticalAlign="bottom" 
            height={36}
            formatter={(value, entry: any) => <span className="text-gray-600 text-xs sm:text-sm ml-1">{entry.payload.fullLabel}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};