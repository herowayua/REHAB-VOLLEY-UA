import React, { useState } from 'react';
import { UserProfile } from '../types';
import { X, Send, User, Briefcase, Building, Phone, Mail } from 'lucide-react';

interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'VETERAN' | 'PARTNER' | 'EXPERT';
  onSubmit: (data: UserProfile) => void;
}

export const FormModal: React.FC<FormModalProps> = ({ isOpen, onClose, type, onSubmit }) => {
  const [profile, setProfile] = useState<UserProfile>({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    organization: '',
    role: '',
    status: ''
  });

  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ ...profile, message, formType: type });
    onClose();
  };

  const getTitle = () => {
    switch (type) {
      case 'VETERAN': return 'Анкета Ветерана';
      case 'PARTNER': return 'Заявка Партнера';
      case 'EXPERT': return 'Анкета Фахівця';
      default: return 'Форма';
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>

      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
        
        <div className="sticky top-0 bg-indigo-600 text-white p-6 flex justify-between items-center z-10">
          <div>
            <h2 className="text-2xl font-bold">{getTitle()}</h2>
            <p className="text-indigo-100 text-sm opacity-90">Будь ласка, заповніть дані для реєстрації</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
          
          {/* Personal Info Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 border-b pb-2 mb-4 flex items-center gap-2">
              <User size={20} className="text-indigo-600" /> 
              {type === 'PARTNER' ? 'Контактна Інформація' : 'Особисті Дані'}
            </h3>

            {/* Partner: Company Name Field (Moved here) */}
            {type === 'PARTNER' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Назва Компанії / Організації</label>
                <div className="relative">
                  <Building size={18} className="absolute left-3 top-2.5 text-gray-400" />
                  <input 
                    type="text" 
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    placeholder="ТОВ 'Назва' або Бренд"
                    value={profile.organization}
                    onChange={e => setProfile({...profile, organization: e.target.value})}
                  />
                </div>
              </div>
            )}
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {type === 'PARTNER' ? "Ім'я (Контактна особа) *" : "Ім'я *"}
                </label>
                <input 
                  required
                  type="text" 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  placeholder="Введіть ім'я"
                  value={profile.firstName}
                  onChange={e => setProfile({...profile, firstName: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {type === 'PARTNER' ? "Прізвище (Контактна особа) *" : "Прізвище *"}
                </label>
                <input 
                  required
                  type="text" 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  placeholder="Введіть прізвище"
                  value={profile.lastName}
                  onChange={e => setProfile({...profile, lastName: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Телефон *</label>
                <div className="relative">
                  <Phone size={18} className="absolute left-3 top-2.5 text-gray-400" />
                  <input 
                    required
                    type="tel" 
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    placeholder="+380..."
                    value={profile.phone}
                    onChange={e => setProfile({...profile, phone: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-2.5 text-gray-400" />
                  <input 
                    type="email" 
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    placeholder="example@mail.com"
                    value={profile.email}
                    onChange={e => setProfile({...profile, email: e.target.value})}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Professional / Status Section (Hidden for Partners as fields are moved up) */}
          {(type === 'EXPERT' || type === 'VETERAN') && (
            <div className="space-y-4 pt-4">
               <h3 className="text-lg font-semibold text-gray-800 border-b pb-2 mb-4 flex items-center gap-2">
                <Briefcase size={20} className="text-indigo-600" /> Професійні Деталі
              </h3>

              {type === 'EXPERT' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Спеціалізація *</label>
                      <select 
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                        value={profile.role}
                        onChange={e => setProfile({...profile, role: e.target.value})}
                      >
                        <option value="">Оберіть...</option>
                        <option value="rehab">Реабілітолог</option>
                        <option value="psych">Психолог</option>
                        <option value="coach">Тренер</option>
                        <option value="manager">Менеджер</option>
                      </select>
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Місце роботи</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                        placeholder="Клініка / Клуб / Приватна практика"
                        value={profile.organization}
                        onChange={e => setProfile({...profile, organization: e.target.value})}
                      />
                   </div>
                </div>
              )}

              {type === 'VETERAN' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Статус / Звання (за бажанням)</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    placeholder="Учасник бойових дій, Ветеран..."
                    value={profile.status}
                    onChange={e => setProfile({...profile, status: e.target.value})}
                  />
                </div>
              )}
            </div>
          )}

          {/* Message / Details Section */}
          <div className="pt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {type === 'PARTNER' ? 'Ваша Пропозиція / Повідомлення' : 
               type === 'VETERAN' ? 'Ваші побажання або потреби' : 
               'Коротко про досвід та мотивацію'}
            </label>
            <textarea 
              className="w-full h-32 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
              placeholder="Напишіть текст тут..."
              value={message}
              onChange={e => setMessage(e.target.value)}
            ></textarea>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <button 
              type="submit"
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:shadow-indigo-500/30 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Send size={20} /> Відправити
            </button>
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-xl transition-colors"
            >
              Скасувати
            </button>
          </div>
          
          <p className="text-xs text-center text-gray-400">
            Натискаючи "Відправити", відкриється ваш поштовий клієнт з готовим листом.
          </p>

        </form>
      </div>
    </div>
  );
};