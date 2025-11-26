import React, { useEffect, useState } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, getDocs, writeBatch, doc } from 'firebase/firestore';
import { UserProfile } from '../types';
import { FileText, User, Calendar, Loader2, Phone, Mail, Building, Database } from 'lucide-react';

// Initial Data for Seeding
const initialEvents = [
  { month: 'СІЧ', day: '15', title: 'Старт тренувального сезону', location: 'Київ, СК "Сокіл"', type: 'Training' },
  { month: 'БЕР', day: '10', title: 'Відкрите тренування для ЗМІ', location: 'Дніпро, "Олімпійські резерви"', type: 'Media' },
  { month: 'ТРА', day: '24', title: 'Регіональний турнір "Кубок Незламних"', location: 'Київ', type: 'Tournament' },
  { month: 'СЕР', day: '05', title: 'Літній реабілітаційний кемп', location: 'Карпати', type: 'Camp' },
  { month: 'ЖОВ', day: '14', title: 'Фінал Кубку Захисників', location: 'Київ', type: 'Tournament' },
  { month: 'ГРУ', day: '20', title: 'Підсумкова гала-зустріч', location: 'Онлайн / Київ', type: 'Media' },
];

const initialBudgetItems = [
  { category: 'I. Персонал', description: 'Оплата 2-х тренерів, 2-х фіз. терапевтів (Київ/Дніпро, часткова зайнятість).', amount: 360000, percentage: 36 },
  { category: 'II. Оренда та Інфраструктура', description: 'Оренда 2-х залів (3 рази/тиждень), комунальні послуги.', amount: 240000, percentage: 24 },
  { category: 'III. Обладнання та Інвентар', description: 'Сітки, м\'ячі, спец. покриття (парафлор), форма (20 комплектів).', amount: 150000, percentage: 15 },
  { category: 'IV. Логістика та Змагання', description: 'Спеціалізований транспорт, виїзди на змагання (4 публічні заходи).', amount: 100000, percentage: 10 },
  { category: 'V. PR та Адмін. Витрати', description: 'PR-модуль (130 000) + Адмін. (20 000).', amount: 150000, percentage: 15 },
];

const initialInKindItems = [
  { sphere: 'ІНФРАСТРУКТУРА', resource: 'Доступні приміщення для тренувань (зали 20х12 м) на пільгових умовах.', partner: 'ОМС Києва/Дніпра, Комунальні СК, Університети', impact: 'Економія 240 000 грн (оренда), забезпечення безперервності тренувань.' },
  { sphere: 'ЛОГІСТИКА', resource: '"Соціальне таксі" / мікроавтобуси для перевезення ветеранів 3 рази/тиждень.', partner: 'Логістичні компанії, Місцеві Служби Соц. Таксі', impact: 'Зняття найбільшого бар’єра для участі ветеранів (проблеми з доїздом).' },
];

export const AdminDashboard: React.FC = () => {
  const [requests, setRequests] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);

  const fetchRequests = async () => {
    try {
      const q = query(collection(db, "requests"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as unknown as UserProfile));
      setRequests(data);
    } catch (error) {
      console.error("Error fetching requests:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleSeedDatabase = async () => {
    if (!window.confirm('Це створить початкові колекції (events, budget, inkind) в базі даних. Продовжити?')) return;
    
    setSeeding(true);
    try {
      const batch = writeBatch(db);

      initialEvents.forEach((event) => {
        const docRef = doc(collection(db, "events"));
        batch.set(docRef, event);
      });

      initialBudgetItems.forEach((item) => {
        const docRef = doc(collection(db, "budget"));
        batch.set(docRef, item);
      });

      initialInKindItems.forEach((item) => {
        const docRef = doc(collection(db, "inkind"));
        batch.set(docRef, item);
      });

      await batch.commit();
      alert('База даних успішно наповнена початковими даними!');
    } catch (error) {
      console.error("Error seeding database:", error);
      alert('Помилка при створенні колекцій.');
    } finally {
      setSeeding(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-indigo-600">
        <Loader2 size={32} className="animate-spin mb-2" />
        <p>Завантаження бази даних...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
           <h2 className="text-2xl font-bold text-gray-900">Центр Керування</h2>
           <p className="text-gray-500">Адміністрування заявок та бази даних.</p>
        </div>
        <div className="flex gap-3">
           <button 
             onClick={handleSeedDatabase} 
             disabled={seeding}
             className="bg-gray-100 text-gray-700 px-4 py-2 rounded-xl font-medium flex items-center gap-2 hover:bg-gray-200 transition-colors disabled:opacity-50"
           >
             {seeding ? <Loader2 size={16} className="animate-spin"/> : <Database size={16} />}
             Ініціалізувати БД
           </button>
           <div className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-xl font-bold text-center shadow-sm">
             <span className="block text-xs uppercase text-indigo-400 tracking-wider">Заявок</span>
             <span className="text-xl">{requests.length}</span>
           </div>
        </div>
      </div>

      <div className="grid gap-4">
        {requests.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-300 text-gray-400">
             <FileText size={48} className="mx-auto mb-3 opacity-20" />
             <p>Поки що немає нових заявок</p>
          </div>
        ) : (
          requests.map((req, idx) => (
            <div key={req.id || idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 group">
              <div className="flex flex-col md:flex-row justify-between md:items-start gap-4 mb-4 border-b border-gray-50 pb-4">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl flex-shrink-0 ${
                    req.formType === 'PARTNER' ? 'bg-purple-100 text-purple-600' :
                    req.formType === 'VETERAN' ? 'bg-blue-100 text-blue-600' :
                    'bg-amber-100 text-amber-600'
                  }`}>
                    <FileText size={24} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-800 text-lg">
                        {req.formType === 'PARTNER' ? 'Партнерський Запит' : 
                         req.formType === 'VETERAN' ? 'Анкета Ветерана' : 'Анкета Фахівця'}
                      </h3>
                      {req.status && (
                        <span className="bg-gray-100 text-gray-500 px-2 py-0.5 rounded text-[10px] font-mono uppercase border border-gray-200">
                          {req.status}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-400 text-xs flex items-center gap-1 mt-1">
                       <Calendar size={10} /> {req.createdAt?.toDate ? req.createdAt.toDate().toLocaleString() : 'Нещодавно'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="space-y-1">
                   <label className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Контактна особа</label>
                   <p className="font-semibold text-gray-800 flex items-center gap-2">
                     <User size={14} className="text-indigo-400" /> {req.firstName} {req.lastName}
                   </p>
                </div>
                
                <div className="space-y-1">
                   <label className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Контакти</label>
                   <p className="text-gray-700 text-sm flex items-center gap-2"><Phone size={12} className="text-gray-400"/> {req.phone}</p>
                   <p className="text-indigo-600 text-sm font-medium flex items-center gap-2"><Mail size={12} className="text-indigo-400"/> {req.email}</p>
                </div>

                {(req.organization || req.role) && (
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Деталі</label>
                    {req.organization && <p className="text-gray-800 text-sm flex items-center gap-2"><Building size={12} className="text-gray-400"/> {req.organization}</p>}
                    {req.role && <p className="text-gray-600 text-sm italic">{req.role}</p>}
                  </div>
                )}
              </div>

              {req.message && (
                <div className="mt-5 bg-gray-50 p-4 rounded-xl text-sm text-gray-600 italic border-l-2 border-indigo-200">
                  "{req.message}"
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};