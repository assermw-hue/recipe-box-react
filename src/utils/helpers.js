export function searchRecipesByTitle(recipes, searchTerm) {
  try {
    if (!Array.isArray(recipes)) {
      throw new Error("recipes must be an array");
    }
    if (typeof searchTerm !== "string") {
      throw new Error("search term must be a string");
    }
    const filtered = recipes.filter(recipe => 
      recipe.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return filtered.map(recipe => recipe.title);
  } catch (error) {
    console.error("Error in searchRecipesByTitle:", error.message);
    throw error;
  } finally {
    console.log("Search completed.");
  }
}

export function calculateAverageCookTime(recipes) {
  try {
    if (!Array.isArray(recipes) || recipes.length === 0) {
      throw new Error("recipes array is empty or invalid");
    }
    const totalMinutes = recipes.reduce((sum, recipe) => {
      const match = recipe.cookTime.match(/\d+/);
      const minutes = match ? parseInt(match[0], 10) : 0;
      return sum + minutes;
    }, 0);
    return Math.round(totalMinutes / recipes.length);
  } catch (error) {
    console.error("Error in calculateAverageCookTime:", error.message);
    throw error;
  } finally {
    console.log("Calculation completed.");
  }
}