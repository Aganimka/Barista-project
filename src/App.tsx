import React, { useState } from 'react';
import Navbar from './components/Navbar';
import RecipeCard from './components/RecipeCard';
import RecipeDetails from './components/RecipeDetails';
import Journal from './components/Journal';
import Calculator from './components/Calculator';
import { recipes, Recipe } from './data/recipes';
import { Coffee, Search } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('recipes');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRecipes = recipes.filter(r => 
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.method.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-stone-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-40">
        <div className="max-w-md mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-orange-800 p-2 rounded-xl">
              <Coffee className="text-white" size={20} />
            </div>
            <h1 className="text-xl font-black text-stone-900 tracking-tight">BrewMaster</h1>
          </div>
          <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto px-6 pt-8">
        {activeTab === 'recipes' && (
          <div className="space-y-8">
            <section className="relative h-48 rounded-3xl overflow-hidden mb-8 shadow-xl shadow-stone-200">
              <img src={new URL('/coffee-hero.jpg', import.meta.url).href} alt="Coffee Brewing" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <h2 className="text-3xl font-bold mb-1 tracking-tight">Доброе утро!</h2>
                <p className="text-stone-300 text-sm font-medium">Какой кофе заварим сегодня?</p>
              </div>
            </section>

            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
              <input 
                type="text" 
                placeholder="Поиск метода или рецепта..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-stone-200 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-orange-800/20 outline-none transition-all shadow-sm"
              />
            </div>

            <div className="grid grid-cols-1 gap-6">
              {filteredRecipes.length > 0 ? (
                filteredRecipes.map(recipe => (
                  <RecipeCard 
                    key={recipe.id} 
                    recipe={recipe} 
                    onClick={setSelectedRecipe} 
                  />
                ))
              ) : (
                <div className="text-center py-12 bg-white rounded-3xl border border-stone-100">
                  <p className="text-stone-400 font-medium">Рецептов не найдено</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'calculator' && <Calculator />}
        {activeTab === 'journal' && <Journal />}
      </main>

      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {selectedRecipe && (
        <RecipeDetails 
          recipe={selectedRecipe} 
          onClose={() => setSelectedRecipe(null)} 
        />
      )}
    </div>
  );
};

export default App;
