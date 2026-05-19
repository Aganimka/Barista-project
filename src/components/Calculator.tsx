import React, { useState } from 'react';
import { Scale, Droplets, Info } from 'lucide-react';

const Calculator: React.FC = () => {
  const [coffee, setCoffee] = useState<number>(18);
  const [ratio, setRatio] = useState<number>(15);
  const water = Math.round(coffee * ratio);

  return (
    <div className="space-y-6">
      <div className="bg-orange-900 rounded-3xl p-8 text-white shadow-xl shadow-orange-900/20 relative overflow-hidden">
        <div className="relative z-10">
          <div className="text-orange-300 text-xs font-bold uppercase tracking-widest mb-2">Объем воды</div>
          <div className="text-6xl font-bold mb-1 flex items-baseline gap-2">
            {water} <span className="text-2xl font-normal opacity-50">мл</span>
          </div>
          <p className="text-orange-200/60 text-sm">Идеально для зерна средней обжарки</p>
        </div>
        <Droplets size={120} className="absolute -right-8 -bottom-8 text-white/5 rotate-12" />
      </div>

      <div className="bg-white rounded-3xl p-6 border border-stone-100 shadow-sm space-y-8">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="font-bold text-stone-900 flex items-center gap-2">
              <Scale size={18} className="text-stone-400" />
              Кофе (г)
            </label>
            <span className="text-2xl font-bold text-orange-800">{coffee}г</span>
          </div>
          <input 
            type="range" 
            min="5" 
            max="100" 
            step="1"
            value={coffee}
            onChange={(e) => setCoffee(Number(e.target.value))}
            className="w-full h-2 bg-stone-100 rounded-lg appearance-none cursor-pointer accent-orange-800"
          />
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="font-bold text-stone-900 flex items-center gap-2">
              <Info size={18} className="text-stone-400" />
              Ratio (1:X)
            </label>
            <span className="text-2xl font-bold text-orange-800">1:{ratio}</span>
          </div>
          <input 
            type="range" 
            min="10" 
            max="25" 
            step="0.5"
            value={ratio}
            onChange={(e) => setRatio(Number(e.target.value))}
            className="w-full h-2 bg-stone-100 rounded-lg appearance-none cursor-pointer accent-orange-800"
          />
          <div className="flex justify-between text-[10px] font-bold text-stone-400 uppercase px-1">
            <span>Крепкий (1:12)</span>
            <span>Баланс (1:15)</span>
            <span>Легкий (1:18)</span>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 rounded-2xl p-4 flex gap-4 border border-blue-100">
        <div className="text-blue-500 shrink-0">
          <Info size={20} />
        </div>
        <p className="text-xs text-blue-800 leading-relaxed">
          <strong>Совет:</strong> Используйте стандартное соотношение 1:15 для большинства светлых обжарок под фильтр. Для эспрессо обычно используется соотношение 1:2.
        </p>
      </div>
    </div>
  );
};

export default Calculator;
