import React, { useState, useEffect } from 'react';
import { TabNeeds } from './components/TabNeeds';
import { TabPartners } from './components/TabPartners';
import { TabVeterans } from './components/TabVeterans';
import { TabExperts } from './components/TabExperts';
import { TabType } from './types';
import { HandHeart, Users, Activity, FileText, Mail, Menu, X, ChevronRight } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>(TabType.NEEDS);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle scroll effect for the sticky header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case TabType.NEEDS:
        return <TabNeeds />;
      case TabType.PARTNERS:
        return <TabPartners />;
      case TabType.VETERANS:
        return <TabVeterans />;
      case TabType.EXPERTS:
        return <TabExperts />;
      default:
        return <TabNeeds />;
    }
  };

  const navItems = [
    { id: TabType.NEEDS, label: 'Аналітика та Потреби', icon: Activity },
    { id: TabType.PARTNERS, label: 'Пропозиція Партнерам', icon: HandHeart },
    { id: TabType.VETERANS, label: 'Опитування Ветеранів', icon: Users },
    { id: TabType.EXPERTS, label: 'Опитування Фахівців', icon: FileText },
  ];

  const handleTabClick = (id: TabType) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800 font-sans selection:bg-indigo-100 selection:text-indigo-800">
      
      {/* Floating Sticky Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          isScrolled || mobileMenuOpen
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-gray-200' 
            : 'bg-white py-5 border-transparent shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo Section */}
            <div className={`flex items-center gap-3 transition-all duration-300 ${isScrolled ? 'scale-95' : 'scale-100'}`}>
              <div className="bg-indigo-600 text-white p-2 rounded-lg shadow-lg">
                <Activity size={isScrolled ? 20 : 24} />
              </div>
              <div>
                <h1 className={`font-extrabold text-indigo-900 leading-none tracking-tight ${isScrolled ? 'text-xl' : 'text-2xl'}`}>
                  REHAB VOLLEY UA
                </h1>
                <p className={`text-gray-500 font-medium ${isScrolled ? 'text-[10px]' : 'text-xs'}`}>
                  Незламна Спільнота України
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`flex items-center gap-2 font-medium py-2 px-4 rounded-full transition-all duration-300 text-sm ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-md transform scale-105'
                        : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-700'
                    }`}
                  >
                    <Icon size={18} className={isActive ? 'text-indigo-100' : 'text-gray-400'} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <div 
          className={`md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-lg transition-all duration-300 ease-in-out overflow-hidden ${
            mobileMenuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="flex flex-col p-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`flex items-center justify-between w-full p-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-100'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${isActive ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-500'}`}>
                      <Icon size={20} />
                    </div>
                    <span>{item.label}</span>
                  </div>
                  {isActive && <ChevronRight size={18} className="text-indigo-400" />}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-grow w-full max-w-6xl mx-auto p-4 sm:p-6 lg:p-8 pt-[110px]">
        
        {/* Mobile Overlay (Darkens background when menu is open) */}
        {mobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/20 z-40 md:hidden top-[80px]"
            onClick={() => setMobileMenuOpen(false)}
          ></div>
        )}

        <main className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-gray-100 min-h-[50vh] animate-in fade-in slide-in-from-bottom-4 duration-700 relative z-0">
          {renderContent()}
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-indigo-900 text-white mt-auto py-12 px-6">
        <div className="max-w-6xl mx-auto text-center space-y-6">
          <p className="text-indigo-200 font-medium text-lg">Контакти для зв'язку та підтримки:</p>
          
          <div className="flex flex-col items-center gap-6">
            <a 
              href="mailto:herowayua@gmail.com" 
              className="text-2xl font-bold hover:text-indigo-300 transition-colors tracking-wide"
            >
              herowayua@gmail.com
            </a>

            <a 
              href="mailto:herowayua@gmail.com"
              className="inline-flex items-center gap-2 bg-white text-indigo-900 hover:bg-indigo-50 font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl"
            >
              <Mail size={20} />
              <span>Зв'язатися з нами</span>
            </a>
          </div>

          <div className="pt-8 border-t border-indigo-800/50 text-sm text-indigo-300/80">
            <p>© 2026 Проєкт «Rehab Volley UA» — Відновлення Незламних</p>
          </div>
        </div>
      </footer>
    </div>
  );
}