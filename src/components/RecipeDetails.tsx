import React, { useState } from 'react';
import { Recipe } from '../data/recipes';
import { X, Scale, Droplets, Thermometer, Info } from 'lucide-react';
import BrewingSession from './BrewingSession';

interface RecipeDetailsProps {
  recipe: Recipe;
  onClose: () => void;
}

const RecipeDetails: React.FC<RecipeDetailsProps> = ({ recipe, onClose }) => {
  const [coffeeWeight, setCoffeeWeight] = useState(recipe.defaultCoffee);
  const [isBrewing, setIsBrewing] = useState(false);
  
  const waterWeight = Math.round(coffeeWeight * recipe.ratio);

  if (isBrewing) {
    return <BrewingSession recipe={recipe} coffeeWeight={coffeeWeight} onClose={onClose} />;
  }

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col md:max-w-lg md:mx-auto md:shadow-2xl">
      <div className="relative h-64">
        <img src={recipe.image} alt={recipe.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-black/20 backdrop-blur-md rounded-full text-white"
        >
          <X size={20} />
        </button>
        <div className="absolute bottom-6 left-6 text-white">
          <h2 className="text-3xl font-bold mb-1">{recipe.name}</h2>
          <span className="bg-orange-500 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
            {recipe.method}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        <section>
          <p className="text-stone-500 leading-relaxed italic border-l-4 border-stone-100 pl-4">
            {recipe.description}
          </p>
        </section>

        <section className="bg-stone-50 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold flex items-center gap-2">
              <Scale size={18} className="text-stone-400" />
              Калькулятор порции
            </h3>
            <span className="text-xs text-stone-400 font-medium uppercase tracking-tighter">Ratio 1:{recipe.ratio}</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-stone-400 uppercase">Кофе (г)</label>
              <input 
                type="number" 
                value={coffeeWeight}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (val >= 0 && val <= 1000) setCoffeeWeight(val);
                }}
                className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 text-lg font-bold focus:ring-2 focus:ring-orange-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-stone-400 uppercase">Вода (г)</label>
              <div className="w-full bg-stone-100 border border-transparent rounded-xl px-4 py-3 text-lg font-bold text-stone-600">
                {waterWeight}
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-4 bg-stone-50 rounded-2xl">
            <div className="p-2 bg-white rounded-lg text-orange-700 shadow-sm">
              <Thermometer size={20} />
            </div>
            <div>
              <div className="text-[10px] text-stone-400 font-bold uppercase">Температура</div>
              <div className="font-bold">{recipe.temp}°C</div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-stone-50 rounded-2xl">
            <div className="p-2 bg-white rounded-lg text-orange-700 shadow-sm">
              <Info size={20} />
            </div>
            <div>
              <div className="text-[10px] text-stone-400 font-bold uppercase">Помол</div>
              <div className="font-bold">{recipe.grind}</div>
            </div>
          </div>
        </section>

        <section className="pb-10">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <Droplets size={18} className="text-stone-400" />
            Этапы заваривания
          </h3>
          <div className="space-y-4">
            {recipe.steps.map((step, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-stone-100 border-2 border-stone-200 flex items-center justify-center text-xs font-bold text-stone-500">
                    {idx + 1}
                  </div>
                  {idx !== recipe.steps.length - 1 && <div className="w-0.5 flex-1 bg-stone-100 my-1" />}
                </div>
                <div className="pb-4">
                  <div className="text-sm font-bold">{step.action}</div>
                  <div className="text-sm text-stone-500">{step.description}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="p-6 bg-white border-t border-stone-100">
        <button 
          onClick={() => setIsBrewing(true)}
          className="w-full bg-orange-800 text-white py-4 rounded-2xl font-bold text-lg hover:bg-orange-900 transition-colors shadow-lg shadow-orange-900/10"
        >
          Начать заваривание
        </button>
      </div>
    </div>
  );
};

export default RecipeDetails;
