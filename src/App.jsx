import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { Recipe } from './utils/Recipe';
import RecipeCard from './RecipeCard';
import AddEditRecipeForm from './AddEditRecipeForm';
import Layout from './Layout';
import NotFound from './NotFound';
import './App.css';

function RecipeList({ recipes, onDelete, onEdit }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || recipe.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'All' || recipe.difficulty === selectedDifficulty;
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  return (
    <div>
      <div className="search-filter-bar">
        <div className="search-input">
          <input 
            type="text" 
            placeholder="Search recipes by title..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="Breakfast">Breakfast</option>
          <option value="Main">Main</option>
          <option value="Dessert">Dessert</option>
          <option value="Snack">Snack</option>
        </select>
        <select value={selectedDifficulty} onChange={(e) => setSelectedDifficulty(e.target.value)}>
          <option value="All">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      {filteredRecipes.length > 0 ? (
        <div className="recipe-grid">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </div>
      ) : (
        <div className="no-recipes">
          <p>No recipes found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}

function AddEditWrapper({ onSave }) {
  const navigate = useNavigate();
  return (
    <div>
      <h2>Add New Recipe</h2>
      <AddEditRecipeForm 
        onSave={(recipe) => {
          onSave(recipe);
          navigate('/');
        }} 
        onCancel={() => navigate('/')} 
      />
    </div>
  );
}

function App() {
  const [recipes, setRecipes] = useState(() => {
    const saved = localStorage.getItem('recipes');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.map(r => new Recipe(r.id, r.title, r.ingredients, r.instructions, r.cookTime, r.category, r.difficulty));
      } catch (e) {
        console.error('Failed to parse localStorage', e);
      }
    }
    return [
      new Recipe(1, "Pancakes", ["flour", "milk", "eggs"], "Mix ingredients and fry on pan.", "15 min", "Breakfast", "Easy"),
      new Recipe(2, "Koshari", ["rice", "lentils", "pasta", "tomato sauce"], "Boil components and layer together.", "45 min", "Main", "Medium"),
      new Recipe(3, "Beef Wellington", ["beef", "pastry", "mushrooms"], "Wrap beef and bake in oven.", "120 min", "Main", "Hard"),
      new Recipe(4, "Chocolate Brownies", ["flour", "cocoa powder", "butter", "eggs", "sugar"], "Mix dry ingredients, combine with wet ingredients, and bake at 350°F for 25 minutes.", "35 min", "Dessert", "Easy"),
      new Recipe(5, "Hummus & Veggies", ["chickpeas", "tahini", "lemon", "garlic", "carrots", "celery"], "Blend chickpeas with tahini and garlic, serve with fresh cut vegetables.", "10 min", "Snack", "Easy")
    ];
  });

  const [editingRecipe, setEditingRecipe] = useState(null);

  useEffect(() => {
    localStorage.setItem('recipes', JSON.stringify(recipes));
  }, [recipes]);

  const handleSaveRecipe = (savedRecipe) => {
    setRecipes(prevRecipes => {
      const exists = prevRecipes.some(r => r.id === savedRecipe.id);
      return exists 
        ? prevRecipes.map(r => r.id === savedRecipe.id ? savedRecipe : r)
        : [...prevRecipes, savedRecipe];
    });
    setEditingRecipe(null);
  };

  const handleDeleteRecipe = (id) => {
    setRecipes(prevRecipes => prevRecipes.filter(recipe => recipe.id !== id));
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={
            editingRecipe ? (
              <div>
                <h2>Edit Recipe</h2>
                <AddEditRecipeForm 
                  existingRecipe={editingRecipe} 
                  onSave={handleSaveRecipe} 
                  onCancel={() => setEditingRecipe(null)} 
                />
              </div>
            ) : (
              <RecipeList recipes={recipes} onDelete={handleDeleteRecipe} onEdit={(rec) => setEditingRecipe(rec)} />
            )
          } />
          <Route path="recipe/new" element={<AddEditWrapper onSave={handleSaveRecipe} />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;