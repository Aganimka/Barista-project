import React from 'react';
import { Recipe } from '../data/recipes';
import { Clock, Thermometer, Gauge } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
  onClick: (recipe: Recipe) => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onClick }) => {
  return (
    <div 
      onClick={() => onClick(recipe)}
      className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden active:scale-[0.98] transition-transform cursor-pointer"
    >
      <div className="h-40 relative">
        <img 
          src={recipe.image} 
          alt={recipe.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider text-stone-800">
          {recipe.method}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-stone-900 text-lg mb-1">{recipe.name}</h3>
        <p className="text-stone-500 text-sm line-clamp-2 mb-4">{recipe.description}</p>
        
        <div className="flex items-center justify-between text-stone-600 text-xs font-medium">
          <div className="flex items-center gap-1">
            <Clock size={14} className="text-orange-700" />
            <span>{Math.max(...recipe.steps.map(s => s.time)) + 30}с</span>
          </div>
          <div className="flex items-center gap-1">
            <Thermometer size={14} className="text-orange-700" />
            <span>{recipe.temp}°C</span>
          </div>
          <div className="flex items-center gap-1">
            <Gauge size={14} className="text-orange-700" />
            <span>{recipe.grind}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
