// Add your recipes here. Each recipe needs a unique "id" (lowercase, dashes, no spaces).
// category must be one of: "main", "side", "dessert"
const RECIPES = [
  {
    id: "lemon-garlic-chicken",
    title: "Lemon Garlic Chicken",
    category: "main",
    time: "40 min",
    servings: "4",
    ingredients: [
      "4 chicken thighs",
      "3 cloves garlic, minced",
      "1 lemon, juiced and zested",
      "2 tbsp olive oil",
      "Salt and pepper",
    ],
    steps: [
      "Preheat oven to 425°F (220°C).",
      "Mix garlic, lemon juice, zest, and olive oil.",
      "Season chicken with salt and pepper, then coat with the lemon mixture.",
      "Roast 30–35 minutes until the internal temperature reaches 165°F.",
    ],
    notes: "Great with roasted potatoes.",
  },
  {
    id: "roasted-broccoli",
    title: "Roasted Broccoli",
    category: "side",
    time: "25 min",
    servings: "4",
    ingredients: ["1 large head broccoli", "2 tbsp olive oil", "Salt", "Parmesan (optional)"],
    steps: [
      "Preheat oven to 425°F.",
      "Toss florets with oil and salt.",
      "Roast 20 minutes, flipping halfway. Top with parmesan.",
    ],
  },
  {
    id: "chocolate-chip-cookies",
    title: "Chocolate Chip Cookies",
    category: "dessert",
    time: "30 min",
    servings: "24 cookies",
    ingredients: [
      "1 cup butter, softened",
      "3/4 cup sugar",
      "3/4 cup brown sugar",
      "2 eggs",
      "1 tsp vanilla",
      "2 1/4 cups flour",
      "1 tsp baking soda",
      "1 tsp salt",
      "2 cups chocolate chips",
    ],
    steps: [
      "Preheat oven to 375°F.",
      "Cream butter and sugars, then beat in eggs and vanilla.",
      "Stir in flour, baking soda, and salt. Fold in chips.",
      "Drop spoonfuls onto a baking sheet and bake 9–11 minutes.",
    ],
  },
];

const CATEGORIES = [
  { key: "main", label: "Main Courses" },
  { key: "side", label: "Sides" },
  { key: "dessert", label: "Desserts" },
];
