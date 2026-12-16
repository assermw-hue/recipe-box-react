export function validateRecipeTitle(title) {
  const titleRegex = /^[a-zA-Z0-9\s,.-]{2,50}$/;
  return titleRegex.test(title);
}

export function validateCookTime(cookTime) {
  const cookTimeRegex = /^\d+\s*(min|mins|minute|minutes)$/i;
  return cookTimeRegex.test(cookTime);
}