import React, { useState, useEffect } from 'react';
import { getJournalEntries, deleteJournalEntry, JournalEntry } from '../data/storage';
import { History, Trash2, Calendar, Coffee, Droplets, Star } from 'lucide-react';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

const Journal: React.FC = () => {
  const [entries, setEntries] = useState<JournalEntry[]>([]);

  useEffect(() => {
    setEntries(getJournalEntries());
  }, []);

  const handleDelete = (id: string) => {
    if (window.confirm('Удалить эту запись?')) {
      deleteJournalEntry(id);
      setEntries(entries.filter(e => e.id !== id));
    }
  };

  const handleClearAll = () => {
    if (window.confirm('Вы уверены, что хотите очистить всю историю?')) {
      localStorage.removeItem('brewmaster_journal');
      setEntries([]);
    }
  };

  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-stone-400 text-center">
        <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mb-6">
          <History size={40} className="text-stone-300" />
        </div>
        <p className="font-bold text-xl text-stone-800 mb-1">Журнал пуст</p>
        <p className="text-stone-500 max-w-[200px]">История ваших завариваний будет появляться здесь</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-20">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-stone-900">История</h2>
        <button 
          onClick={handleClearAll}
          className="text-xs font-bold text-stone-400 hover:text-red-500 transition-colors uppercase tracking-wider"
        >
          Очистить всё
        </button>
      </div>
      {entries.map((entry) => (
        <div key={entry.id} className="bg-white rounded-3xl p-6 border border-stone-100 shadow-sm relative overflow-hidden">
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="text-[10px] font-bold text-orange-700 uppercase mb-2 flex items-center gap-1.5 tracking-wider">
                <Calendar size={12} />
                {format(new Date(entry.date), 'd MMMM, HH:mm', { locale: ru })}
              </div>
              <h3 className="text-xl font-bold text-stone-900">{entry.recipeName}</h3>
            </div>
            <button 
              onClick={() => handleDelete(entry.id)}
              className="p-2 bg-stone-50 text-stone-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
            >
              <Trash2 size={18} />
            </button>
          </div>

          <div className="flex gap-4">
            <div className="flex-1 bg-stone-50 rounded-2xl p-3 flex flex-col items-center gap-1">
              <Coffee size={14} className="text-stone-400" />
              <span className="text-sm font-bold text-stone-800">{entry.coffeeWeight}г</span>
            </div>
            <div className="flex-1 bg-stone-50 rounded-2xl p-3 flex flex-col items-center gap-1">
              <Droplets size={14} className="text-stone-400" />
              <span className="text-sm font-bold text-stone-800">{Math.round(entry.waterWeight)}г</span>
            </div>
            <div className="flex-1 bg-stone-50 rounded-2xl p-3 flex flex-col items-center gap-1">
              <Star size={14} className="text-yellow-500 fill-yellow-500" />
              <span className="text-sm font-bold text-stone-800">5.0</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Journal;
