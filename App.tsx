import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { TabAnalytics } from './components/TabAnalytics';
import { TabExpenses } from './components/TabExpenses';
import { TabPartners } from './components/TabPartners';
import { TabVeterans } from './components/TabVeterans';
import { TabExperts } from './components/TabExperts';
import { NotificationSystem } from './components/NotificationSystem';
import { FormModal } from './components/FormModal';
import { TabType, Notification, UserProfile } from './types';
import { Menu, Mail } from 'lucide-react';
import { db } from './firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>(TabType.ANALYTICS_GENERAL);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'VETERAN' | 'PARTNER' | 'EXPERT'>('PARTNER');

  const addNotification = (title: string, message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
      const id = Math.random().toString(36).substr(2, 9);
      setNotifications(prev => [...prev, { id, title, message, type }]);
  };

  const removeNotification = (id: string) => {
      setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // Handler to open specific forms from anywhere
  const openForm = (type: 'VETERAN' | 'PARTNER' | 'EXPERT') => {
    setModalType(type);
    setModalOpen(true);
  };

  const handleFormSubmit = async (data: UserProfile) => {
    // 1. Save to Firebase Firestore
    try {
      addNotification('Обробка...', 'Зберігаємо ваші дані в системі...', 'info');
      
      await addDoc(collection(db, "requests"), {
        ...data,
        createdAt: serverTimestamp(),
        source: 'web_app_v2'
      });

      // 2. Success Feedback
      addNotification('Успішно!', 'Дані збережено в базі. Формуємо лист...', 'success');

      // 3. Create mailto link (as backup/confirmation)
      const subject = encodeURIComponent(`Нова заявка: ${data.formType}`);
      const body = encodeURIComponent(
        `Ім'я: ${data.firstName} ${data.lastName}\n` +
        `Телефон: ${data.phone}\n` +
        `Email: ${data.email}\n` +
        `Організація: ${data.organization || '-'}\n` +
        `Роль/Статус: ${data.role || data.status || '-'}\n` +
        `Повідомлення: ${data.message}`
      );
      
      setTimeout(() => {
          window.location.href = `mailto:herowayua@gmail.com?subject=${subject}&body=${body}`;
      }, 1500);

    } catch (error) {
      console.error("Error adding document: ", error);
      addNotification('Увага', 'Дані не збережено в хмарі, але ми відкриємо пошту.', 'warning');
      
      // Fallback mailto even if DB fails
      const subject = encodeURIComponent(`Нова заявка: ${data.formType}`);
      const body = encodeURIComponent(
        `Ім'я: ${data.firstName} ${data.lastName}\n` +
        `Телефон: ${data.phone}\n` +
        `Email: ${data.email}\n` +
        `Організація: ${data.organization || '-'}\n` +
        `Роль/Статус: ${data.role || data.status || '-'}\n` +
        `Повідомлення: ${data.message}`
      );
       setTimeout(() => {
          window.location.href = `mailto:herowayua@gmail.com?subject=${subject}&body=${body}`;
      }, 1500);
    }
  };

  // Initial welcome message
  useEffect(() => {
      setTimeout(() => {
          addNotification('Система готова', 'Ласкаво просимо до оновленої HR-панелі (Сезон 2026).', 'success');
      }, 1000);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case TabType.ANALYTICS_GENERAL:
        return <TabAnalytics />;
      case TabType.EXPENSES_GENERAL:
        return <TabExpenses />;
      case TabType.FUNDING_PARTNERS:
      case TabType.FUNDING_GRANTS:
        return (
           <div className="space-y-8 animate-in fade-in duration-500">
              <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
                  <div>
                    <h3 className="font-bold text-indigo-900 text-lg">Бажаєте стати партнером?</h3>
                    <p className="text-indigo-700 text-sm mt-1">Заповніть коротку форму, і ми зв'яжемося з вами для обговорення співпраці.</p>
                  </div>
                  <button 
                    onClick={() => openForm('PARTNER')}
                    className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-bold hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-200 whitespace-nowrap"
                  >
                    Заповнити заявку
                  </button>
              </div>
              <TabPartners onOpenInquiry={() => openForm('PARTNER')} />
           </div>
        );
      case TabType.SURVEY_VETERANS:
        return (
            <div className="space-y-8 animate-in fade-in duration-500">
                <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
                  <div>
                    <h3 className="font-bold text-indigo-900 text-lg">Анкета для Ветерана</h3>
                    <p className="text-indigo-700 text-sm mt-1">Приєднуйтесь до команди. Заповніть свої дані онлайн.</p>
                  </div>
                  <button 
                    onClick={() => openForm('VETERAN')}
                    className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-bold hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-200 whitespace-nowrap"
                  >
                    Заповнити анкету
                  </button>
              </div>
              <TabVeterans />
            </div>
        );
      case TabType.SURVEY_EXPERTS:
        return (
            <div className="space-y-8 animate-in fade-in duration-500">
                <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
                  <div>
                    <h3 className="font-bold text-indigo-900 text-lg">Анкета Фахівця</h3>
                    <p className="text-indigo-700 text-sm mt-1">Реабілітологи та тренери, ми чекаємо на вашу експертизу.</p>
                  </div>
                  <button 
                    onClick={() => openForm('EXPERT')}
                    className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-bold hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-200 whitespace-nowrap"
                  >
                    Заповнити анкету
                  </button>
              </div>
              <TabExperts />
            </div>
        );
      case TabType.TEAM_GENERAL:
        return (
          <div className="p-8 text-center bg-white rounded-2xl shadow-sm border border-gray-100 h-96 flex flex-col items-center justify-center animate-in zoom-in-95 duration-300">
             <div className="bg-gray-100 p-4 rounded-full mb-4">
               <Mail size={32} className="text-gray-400" />
             </div>
             <h2 className="text-xl font-bold text-gray-800">Розділ "Співробітники" в розробці</h2>
             <p className="text-gray-500 mt-2 max-w-md">Тут буде інформація про тренерський склад, адміністрацію та відкриті вакансії проєкту.</p>
          </div>
        );
      default:
        return <TabAnalytics />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans selection:bg-indigo-100 selection:text-indigo-800 flex">
      
      {/* Sidebar Component */}
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }} 
        isOpen={sidebarOpen} 
        onCloseMobile={() => setSidebarOpen(false)} 
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen md:ml-72 transition-all duration-300">
        
        {/* Mobile Header */}
        <header className="md:hidden bg-white border-b border-gray-200 p-4 flex items-center justify-between sticky top-0 z-30 shadow-sm">
           <div className="flex items-center gap-3">
             <button onClick={() => setSidebarOpen(true)} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <Menu size={24} />
             </button>
             <span className="font-bold text-indigo-900 text-lg">REHAB VOLLEY</span>
           </div>
        </header>

        {/* Content Pad */}
        <main className="flex-grow p-4 sm:p-6 lg:p-8 w-full max-w-7xl mx-auto">
           {renderContent()}
        </main>

        {/* Footer (Desktop only mainly) */}
        <footer className="bg-white border-t border-gray-200 py-6 px-8 text-center text-sm text-gray-500 flex flex-col items-center gap-2">
           <p>© 2026 Проєкт «Rehab Volley UA». Всі права захищено.</p>
           <a href="mailto:herowayua@gmail.com" className="text-indigo-600 hover:underline font-medium">herowayua@gmail.com</a>
           
           <a 
             href="mailto:herowayua@gmail.com" 
             className="mt-2 inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm font-medium"
           >
             <Mail size={16} />
             Зв'язатися з нами
           </a>
        </footer>
      </div>

      {/* Overlays */}
      <NotificationSystem notifications={notifications} onDismiss={removeNotification} />
      <FormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} type={modalType} onSubmit={handleFormSubmit} />

    </div>
  );
}