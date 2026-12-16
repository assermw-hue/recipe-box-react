import React, { useState, useEffect } from 'react';
import './App.css';

function RecipeCard({ recipe, onEdit, onDelete }) {
  const [timeLeft, setTimeLeft] = useState(null);
  const [isCooking, setIsCooking] = useState(false);

  const getMinutes = (cookTimeString) => {
    const match = cookTimeString.match(/\d+/);
    return match ? parseInt(match[0], 10) * 60 : 60;
  };

  useEffect(() => {
    if (!isCooking || timeLeft === null) return;
    if (timeLeft <= 0) {
      setIsCooking(false);
      alert(`Time's up for ${recipe.title}!`);
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [isCooking, timeLeft, recipe.title]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleDeleteClick = () => {
    if (window.confirm(`Delete "${recipe.title}"?`)) {
      onDelete(recipe.id);
    }
  };

  const handleStartCooking = () => {
    if (timeLeft === null || timeLeft === 0) {
      setTimeLeft(getMinutes(recipe.cookTime));
    }
    setIsCooking(true);
  };

  return (
    <div className="recipe-card">
      <h3>{recipe.title}</h3>
      <p><strong>Ingredients:</strong> {recipe.ingredients.join(', ')}</p>
      <p><strong>Instructions:</strong> {recipe.instructions}</p>
      <div className="recipe-meta">
        <span>{recipe.cookTime}</span>
        <span>{recipe.category}</span>
      </div>
      <div className={`difficulty-badge difficulty-${recipe.difficulty.toLowerCase()}`}>
        Difficulty: {recipe.difficulty}
      </div>
      <div className="timer-section">
        <div className="timer-display">{timeLeft !== null ? formatTime(timeLeft) : recipe.cookTime}</div>
        <button 
          onClick={isCooking ? () => setIsCooking(false) : handleStartCooking}
          className={isCooking ? 'btn-warning' : 'btn-primary'}
        >
          {isCooking ? 'Pause' : 'Start Cooking'}
        </button>
      </div>
      <div className="card-buttons">
        <button onClick={() => onEdit(recipe)} className="btn-secondary">Edit</button>
        <button onClick={handleDeleteClick} className="btn-danger">Delete</button>
      </div>
    </div>
  );
}

export default RecipeCard;