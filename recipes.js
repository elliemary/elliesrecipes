// Add your recipes here. Each recipe needs a unique "id" (lowercase, dashes, no spaces).
// category must be one of: "main", "side", "dessert"
const RECIPES = [
  {
    id: "roasted-parmesan-green-beans",
    title: "Roasted Parmesan Green Beans",
    category: "side",
    time: "15–20 min",
    servings: "",
    ingredients: [
      "1 lb fresh green beans",
      "2 tbsp olive oil",
      "2 tbsp grated parmesan",
      "2 tbsp panko",
      "1/2 tsp salt",
      "1/4 tsp garlic powder",
    ],
    steps: [
      "Preheat oven to 400°F.",
      "Toss green beans with olive oil, parmesan, panko, salt, and garlic powder.",
      "Spread green beans out evenly on a baking sheet.",
      "Bake 15–20 minutes.",
    ],
    notes: "Source: madetobeamomma.com/roasted-parmesan-green-beans",
  },
];

const CATEGORIES = [
  { key: "main", label: "Main Courses" },
  { key: "side", label: "Sides" },
  { key: "dessert", label: "Desserts" },
];
