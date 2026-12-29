// Add your recipes here. Each recipe needs a unique "id" (lowercase, dashes, no spaces).
// category must be one of: "main", "side", "dessert"
const RECIPES = [
  {
    id: "oatmeal-chocolate-chip-cookies",
    title: "Oatmeal Chocolate Chip Cookies",
    category: "dessert",
    time: "11 min bake",
    servings: "",
    ingredients: [
      "3/4 cup Crisco",
      "3/4 cup brown sugar",
      "3/4 cup sugar",
      "2 eggs",
      "1 tsp salt",
      "1 tsp baking soda",
      "1/2 tsp baking powder",
      "3/4 tsp vanilla extract",
      "2 1/4 cups flour",
      "Chocolate chips",
    ],
    steps: [
      "Preheat oven to 350°F.",
      "Mix all ingredients together.",
      "Bake for 11 minutes.",
    ],
  },
  {
    id: "tashas-filet-mignon",
    title: "Tasha's Filet Mignon",
    category: "main",
    time: "",
    servings: "",
    ingredients: [
      "Filet mignon",
      "Dale's Seasoning Original Blend Gluten Free marinade",
      "Adams Reserve Gunpowder rub",
    ],
    steps: [
      "Marinate the filet mignon in Dale's Seasoning in the fridge for 30 minutes to 2 hours.",
      "Take out of the fridge and pat dry.",
      "Add Adams Reserve Gunpowder rub to both sides.",
      "Sear on high in a skillet for about 2 minutes on each side.",
      "Bake at 400°F for about 8–15 minutes, until the internal temperature reaches 145°F.",
      "Let rest for 3 minutes.",
    ],
  },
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
    notes: "Can sub olive oil for butter",
  },
];

const CATEGORIES = [
  { key: "main", label: "Main Courses" },
  { key: "side", label: "Sides" },
  { key: "dessert", label: "Desserts" },
];
