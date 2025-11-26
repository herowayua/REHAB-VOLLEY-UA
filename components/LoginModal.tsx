import React, { useState } from 'react';
import { UserRole } from '../types';
import { Lock, X, LogIn } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (role: UserRole) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password === 'admin') {
      onLogin(UserRole.EMPLOYEE);
      onClose();
    } else if (password === 'partner') {
      onLogin(UserRole.PARTNER);
      onClose();
    } else {
      setError('Невірний пароль (спробуйте "admin" або "partner")');
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="bg-indigo-600 p-6 text-center">
          <div className="inline-flex p-3 bg-white/20 rounded-full mb-3 text-white">
            <Lock size={24} />
          </div>
          <h2 className="text-xl font-bold text-white">Вхід у систему</h2>
          <p className="text-indigo-100 text-sm">Доступ для співробітників</p>
        </div>

        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Пароль доступу</label>
            <input 
              type="password" 
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
            />
            {error && <p className="text-red-500 text-xs mt-1 font-medium">{error}</p>}
          </div>

          <div className="text-xs text-gray-400 bg-gray-50 p-2 rounded">
            <p>Демо пароль: <strong>admin</strong></p>
          </div>

          <button 
            type="submit" 
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
          >
            <LogIn size={18} /> Увійти
          </button>
        </form>
      </div>
    </div>
  );
};