import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { Employee, EmployeeCategory } from '../types';
import { Users, Phone, Mail, Briefcase, Plus, Edit2, Trash2, X, Save, Shield, User, Activity, HeartPulse, Calculator } from 'lucide-react';

interface TabEmployeesProps {
  isEditable?: boolean;
}

const CATEGORY_LABELS: Record<EmployeeCategory, string> = {
  ADMIN: 'Адміністратор',
  DIRECTOR: 'Директор',
  COACH: 'Тренер',
  PSYCHOLOGIST: 'Психолог',
  REHAB: 'Реабілітолог',
  ACCOUNTANT: 'Бухгалтер',
  MANAGER: 'Менеджер',
  OTHER: 'Інше'
};

const getCategoryIcon = (cat: EmployeeCategory) => {
  switch (cat) {
    case 'ADMIN': return <Shield size={18} />;
    case 'DIRECTOR': return <Briefcase size={18} />;
    case 'COACH': return <Activity size={18} />;
    case 'PSYCHOLOGIST':
    case 'REHAB': return <HeartPulse size={18} />;
    case 'ACCOUNTANT': return <Calculator size={18} />;
    default: return <User size={18} />;
  }
};

export const TabEmployees: React.FC<TabEmployeesProps> = ({ isEditable = false }) => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Employee>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    position: '',
    category: 'COACH',
    bio: ''
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "employees"));
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Employee));
      setEmployees(data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateDoc(doc(db, "employees", editingId), { ...formData });
        setEmployees(prev => prev.map(emp => emp.id === editingId ? { ...formData, id: editingId } : emp));
      } else {
        const docRef = await addDoc(collection(db, "employees"), formData);
        setEmployees(prev => [...prev, { ...formData, id: docRef.id }]);
      }
      handleCloseForm();
    } catch (error) {
      console.error("Error saving employee:", error);
      alert("Помилка при збереженні");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Видалити цього співробітника з бази?')) {
      try {
        await deleteDoc(doc(db, "employees", id));
        setEmployees(prev => prev.filter(emp => emp.id !== id));
      } catch (error) {
        console.error("Error deleting employee:", error);
      }
    }
  };

  const handleEdit = (emp: Employee) => {
    setFormData(emp);
    setEditingId(emp.id || null);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingId(null);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      position: '',
      category: 'COACH',
      bio: ''
    });
  };

  if (loading) {
    return <div className="p-12 text-center text-gray-500">Завантаження команди...</div>;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-indigo-50 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-indigo-900 mb-2">Наша Команда</h2>
          <p className="text-gray-600">Професіонали, які втілюють місію Rehab Volley UA.</p>
        </div>
        {isEditable && (
          <button 
            onClick={() => setIsFormOpen(true)}
            className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-md flex items-center gap-2"
          >
            <Plus size={20} /> Додати Співробітника
          </button>
        )}
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95">
            <div className="bg-indigo-50 p-6 border-b border-indigo-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-indigo-900">
                {editingId ? 'Редагувати профіль' : 'Новий співробітник'}
              </h3>
              <button onClick={handleCloseForm} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ім'я *</label>
                  <input required type="text" className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Прізвище *</label>
                  <input required type="text" className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Роль в системі (Категорія) *</label>
                  <select className="w-full border rounded-lg p-2.5 bg-white focus:ring-2 focus:ring-indigo-500 outline-none" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as EmployeeCategory})}>
                    {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                      <option key={key} value={key}>{label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Посада (для відображення) *</label>
                  <input required placeholder="Напр. Головний Тренер" type="text" className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none" value={formData.position} onChange={e => setFormData({...formData, position: e.target.value})} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Телефон</label>
                  <input type="tel" className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input type="email" className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Коротка біографія / Опис</label>
                <textarea rows={3} className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none resize-none" value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})} />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={handleCloseForm} className="px-6 py-2 rounded-lg bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors">Скасувати</button>
                <button type="submit" className="px-6 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 shadow-md transition-colors flex items-center gap-2">
                  <Save size={18} /> Зберегти
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {employees.length === 0 ? (
          <div className="col-span-full text-center py-12 bg-white rounded-xl border border-dashed border-gray-300 text-gray-400">
            <Users size={48} className="mx-auto mb-3 opacity-20" />
            <p>Співробітників ще не додано.</p>
          </div>
        ) : (
          employees.map((emp) => (
            <div key={emp.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group overflow-hidden flex flex-col">
              
              <div className="p-6 flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl bg-indigo-50 text-indigo-600`}>
                    {getCategoryIcon(emp.category)}
                  </div>
                  {isEditable && (
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleEdit(emp)} className="p-2 bg-gray-100 text-indigo-600 rounded-lg hover:bg-indigo-100"><Edit2 size={16}/></button>
                      <button onClick={() => emp.id && handleDelete(emp.id)} className="p-2 bg-gray-100 text-red-500 rounded-lg hover:bg-red-100"><Trash2 size={16}/></button>
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-bold text-gray-900">{emp.firstName} {emp.lastName}</h3>
                <p className="text-indigo-600 font-medium text-sm mb-4">{emp.position}</p>
                
                <div className="space-y-2 mb-4">
                  {emp.phone && (
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                      <Phone size={14} /> {emp.phone}
                    </div>
                  )}
                  {emp.email && (
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                      <Mail size={14} /> {emp.email}
                    </div>
                  )}
                </div>

                {emp.bio && (
                  <p className="text-gray-500 text-sm italic line-clamp-3 border-t border-gray-50 pt-3">
                    "{emp.bio}"
                  </p>
                )}
              </div>
              
              <div className="bg-gray-50 px-6 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider border-t border-gray-100 flex justify-between items-center">
                <span>{CATEGORY_LABELS[emp.category]}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};