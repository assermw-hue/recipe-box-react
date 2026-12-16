import React, { useState, useEffect } from 'react';
import { Recipe } from './utils/Recipe';
import { validateRecipeTitle, validateCookTime } from './utils/validators';
import './App.css';

function AddEditRecipeForm({ existingRecipe, onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');
  const [cookTime, setCookTime] = useState('');
  const [category, setCategory] = useState('Breakfast');
  const [difficulty, setDifficulty] = useState('Easy');
  const [titleError, setTitleError] = useState('');
  const [cookTimeError, setCookTimeError] = useState('');

  useEffect(() => {
    if (existingRecipe) {
      setTitle(existingRecipe.title);
      setIngredients(existingRecipe.ingredients.join(', '));
      setInstructions(existingRecipe.instructions);
      setCookTime(existingRecipe.cookTime);
      setCategory(existingRecipe.category);
      setDifficulty(existingRecipe.difficulty);
    }
  }, [existingRecipe]);

  const handleTitleChange = (e) => {
    const val = e.target.value;
    setTitle(val);
    setTitleError(validateRecipeTitle(val) ? '' : 'Invalid title');
  };

  const handleCookTimeChange = (e) => {
    const val = e.target.value;
    setCookTime(val);
    setCookTimeError(validateCookTime(val) ? '' : 'Format: "30 min"');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateRecipeTitle(title) || !validateCookTime(cookTime)) {
      alert('Please fix validation errors before submitting.');
      return;
    }

    const ingredientsArray = ingredients.split(',').map(item => item.trim()).filter(Boolean);

    if (existingRecipe) {
      existingRecipe.title = title;
      existingRecipe.ingredients = ingredientsArray;
      existingRecipe.instructions = instructions;
      existingRecipe.cookTime = cookTime;
      existingRecipe.category = category;
      existingRecipe.difficulty = difficulty;
      onSave(existingRecipe);
    } else {
      const newRecipe = new Recipe(
        Date.now(),
        title,
        ingredientsArray,
        instructions,
        cookTime,
        category,
        difficulty
      );
      onSave(newRecipe);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{existingRecipe ? 'Edit Recipe' : 'Add New Recipe'}</h3>
      
      <div className="form-group">
        <label>Title</label>
        <input type="text" value={title} onChange={handleTitleChange} required />
        {titleError && <p className="error-message">{titleError}</p>}
      </div>

      <div className="form-group">
        <label>Ingredients (comma separated)</label>
        <input type="text" value={ingredients} onChange={(e) => setIngredients(e.target.value)} required />
      </div>

      <div className="form-group">
        <label>Instructions</label>
        <textarea value={instructions} onChange={(e) => setInstructions(e.target.value)} required></textarea>
      </div>

      <div className="form-group">
        <label>Cook Time</label>
        <input type="text" value={cookTime} onChange={handleCookTimeChange} required />
        {cookTimeError && <p className="error-message">{cookTimeError}</p>}
      </div>

      <div className="form-group">
        <label>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Breakfast">Breakfast</option>
          <option value="Main">Main</option>
          <option value="Dessert">Dessert</option>
          <option value="Snack">Snack</option>
        </select>
      </div>

      <div className="form-group">
        <label>Difficulty</label>
        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      <div className="form-buttons">
        <button type="submit" className="btn-success">
          {existingRecipe ? 'Update Recipe' : 'Add Recipe'}
        </button>
        {existingRecipe && (
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default AddEditRecipeForm;