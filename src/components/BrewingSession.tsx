import React, { useState, useEffect, useRef } from 'react';
import { Recipe } from '../data/recipes';
import { Play, Pause, RotateCcw, X, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { saveJournalEntry } from '../data/storage';

interface BrewingSessionProps {
  recipe: Recipe;
  coffeeWeight: number;
  onClose: () => void;
}

const BrewingSession: React.FC<BrewingSessionProps> = ({ recipe, coffeeWeight, onClose }) => {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const totalWater = coffeeWeight * recipe.ratio;
  
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isActive) {
      timerRef.current = window.setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive]);

  const currentStep = [...recipe.steps]
    .sort((a, b) => b.time - a.time)
    .find(s => seconds >= s.time) || recipe.steps[0];

  const nextStep = recipe.steps.find(s => s.time > seconds);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleFinish = () => {
    setIsActive(false);
    setIsFinished(true);
    saveJournalEntry({
      id: Date.now().toString(),
      date: new Date().toISOString(),
      recipeName: recipe.name,
      coffeeWeight,
      waterWeight: totalWater,
      rating: 0,
      notes: ''
    });
  };

  const handleClose = () => {
    if (isActive && !isFinished) {
      if (window.confirm('Прервать процесс заваривания?')) {
        onClose();
      }
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-stone-900 text-white z-[60] flex flex-col">
      <div className="p-6 flex justify-between items-center border-b border-white/10">
        <h2 className="text-lg font-bold truncate pr-4">{recipe.name}</h2>
        <button onClick={handleClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <X size={24} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-center space-y-12">
        {/* Timer Display */}
        <div className="text-center">
          <div className="text-7xl font-mono font-bold tracking-tighter text-orange-500 mb-2">
            {formatTime(seconds)}
          </div>
          <p className="text-stone-400 font-medium">Общий объем: {totalWater}г воды</p>
        </div>

        {/* Current Step Card */}
        <AnimatePresence mode="wait">
          {!isFinished ? (
            <motion.div 
              key={currentStep.action}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full bg-white/5 border border-white/10 rounded-3xl p-8 text-center"
            >
              <div className="text-orange-400 text-sm font-bold uppercase tracking-widest mb-4">Текущий этап</div>
              <h3 className="text-2xl font-bold mb-4">{currentStep.action}</h3>
              <p className="text-stone-300 text-lg">{currentStep.description}</p>
              
              {nextStep && (
                <div className="mt-8 pt-6 border-t border-white/10 text-stone-500 text-sm">
                  Следующий: {nextStep.action} через {nextStep.time - seconds}с
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center space-y-4"
            >
              <CheckCircle2 size={64} className="text-green-500 mx-auto" />
              <h3 className="text-3xl font-bold">Готово!</h3>
              <p className="text-stone-400">Рецепт успешно заварен и сохранен в журнал.</p>
              <button 
                onClick={onClose}
                className="mt-6 bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-stone-200 transition-colors"
              >
                Вернуться назад
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Controls */}
        {!isFinished && (
          <div className="flex items-center gap-8 pt-8">
            <button 
              onClick={() => { setSeconds(0); setIsActive(false); }}
              className="p-4 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-stone-400"
            >
              <RotateCcw size={24} />
            </button>
            <button 
              onClick={() => setIsActive(!isActive)}
              className={`w-20 h-20 flex items-center justify-center rounded-full transition-transform active:scale-95 ${
                isActive ? 'bg-orange-600' : 'bg-orange-500'
              } shadow-lg shadow-orange-500/20`}
            >
              {isActive ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
            </button>
            <button 
              onClick={handleFinish}
              className="p-4 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-stone-400"
            >
              <CheckCircle2 size={24} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BrewingSession;
