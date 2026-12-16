export class Recipe {
  constructor(id, title, ingredients, instructions, cookTime, category, difficulty) {
    this.id = id;
    this.title = title;
    this.ingredients = ingredients;
    this.instructions = instructions;
    this.cookTime = cookTime;
    this.category = category;
    this._difficulty = null;
    this.difficulty = difficulty;
  }

  get difficulty() {
    return this._difficulty;
  }

  set difficulty(value) {
    const validDifficulties = ["Easy", "Medium", "Hard"];
    if (!validDifficulties.includes(value)) {
      throw new Error(`Invalid difficulty: "${value}"`);
    }
    this._difficulty = value;
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      ingredients: this.ingredients,
      instructions: this.instructions,
      cookTime: this.cookTime,
      category: this.category,
      difficulty: this._difficulty
    };
  }
}