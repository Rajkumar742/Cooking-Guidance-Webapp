const recipes = [
  {
    id: 1,
    title: "Chicken Biryani",
    image: "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?q=80&w=1200&auto=format&fit=crop",
    category: "Indian",
    time: "45 mins",
    ingredients: [
      "2 cups basmati rice",
      "500g chicken",
      "2 onions",
      "2 tomatoes",
      "Biryani masala",
      "Curd",
      "Mint leaves"
    ],
    steps: [
      "Step 1: Wash basmati rice thoroughly and soak for 20 minutes.",
      "Step 2: Heat oil in a pan and fry sliced onions until golden brown.",
      "Step 3: Add tomatoes and cook until soft.",
      "Step 4: Add ginger garlic paste and cook for 2 minutes.",
      "Step 5: Add chicken pieces and cook for 10 minutes.",
      "Step 6: Add curd, mint leaves, and biryani masala.",
      "Step 7: Cook until chicken becomes tender.",
      "Step 8: Boil rice separately until 70% cooked.",
      "Step 9: Layer rice over chicken masala.",
      "Step 10: Cover and cook on low flame for 15 minutes.",
      "Step 11: Mix gently and serve hot."
    ]
  },

  {
    id: 2,
    title: "Pasta Alfredo",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9",
    category: "Italian",
    time: "25 mins",
    ingredients: [
      "200g pasta",
      "Butter",
      "Cream",
      "Garlic",
      "Cheese",
      "Pepper"
    ],
    steps: [
      "Step 1: Boil water in a large pot.",
      "Step 2: Add pasta and cook until soft.",
      "Step 3: Drain water and keep pasta aside.",
      "Step 4: Heat butter in a pan.",
      "Step 5: Add chopped garlic and sauté.",
      "Step 6: Pour fresh cream into the pan.",
      "Step 7: Add cheese and stir well.",
      "Step 8: Add black pepper and salt.",
      "Step 9: Add boiled pasta into sauce.",
      "Step 10: Mix everything well.",
      "Step 11: Serve hot with cheese topping."
    ]
  },

  {
    id: 3,
    title: "Veg Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591",
    category: "Italian",
    time: "40 mins",
    ingredients: [
      "Pizza dough",
      "Cheese",
      "Capsicum",
      "Onion",
      "Tomato sauce",
      "Olives"
    ],
    steps: [
      "Step 1: Prepare pizza dough and roll it.",
      "Step 2: Apply tomato sauce evenly.",
      "Step 3: Add grated cheese on top.",
      "Step 4: Add vegetables and olives.",
      "Step 5: Sprinkle oregano and chili flakes.",
      "Step 6: Preheat oven to 220°C.",
      "Step 7: Bake pizza for 15 minutes.",
      "Step 8: Remove from oven carefully.",
      "Step 9: Slice pizza into pieces.",
      "Step 10: Serve hot."
    ]
  },

  {
    id: 4,
    title: "Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
    category: "Fast Food",
    time: "20 mins",
    ingredients: [
      "Burger buns",
      "Patty",
      "Cheese slice",
      "Lettuce",
      "Tomato",
      "Mayonnaise"
    ],
    steps: [
      "Step 1: Heat pan and cook burger patty.",
      "Step 2: Toast burger buns lightly.",
      "Step 3: Spread mayonnaise on buns.",
      "Step 4: Place lettuce and tomato slices.",
      "Step 5: Add cooked patty.",
      "Step 6: Place cheese slice on top.",
      "Step 7: Cover with another bun.",
      "Step 8: Secure with toothpick.",
      "Step 9: Serve with fries and ketchup."
    ]
  },

  {
    id: 5,
    title: "French Fries",
    image: "https://images.unsplash.com/photo-1576107232684-1279f390859f",
    category: "Snacks",
    time: "30 mins",
    ingredients: [
      "Potatoes",
      "Salt",
      "Oil",
      "Pepper"
    ],
    steps: [
      "Step 1: Peel potatoes and cut into strips.",
      "Step 2: Wash potato strips in water.",
      "Step 3: Dry them completely.",
      "Step 4: Heat oil in deep pan.",
      "Step 5: Fry potatoes until light golden.",
      "Step 6: Remove and cool for 5 minutes.",
      "Step 7: Fry again until crispy.",
      "Step 8: Sprinkle salt and pepper.",
      "Step 9: Serve hot with ketchup."
    ]
  },

  {
    id: 6,
    title: "Chocolate Cake",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
    category: "Dessert",
    time: "1 hour",
    ingredients: [
      "Flour",
      "Cocoa powder",
      "Sugar",
      "Eggs",
      "Butter",
      "Milk"
    ],
    steps: [
      "Step 1: Preheat oven to 180°C.",
      "Step 2: Mix flour and cocoa powder.",
      "Step 3: Beat eggs and sugar together.",
      "Step 4: Add butter and milk.",
      "Step 5: Combine dry and wet ingredients.",
      "Step 6: Pour batter into cake tin.",
      "Step 7: Bake for 35 minutes.",
      "Step 8: Allow cake to cool.",
      "Step 9: Decorate with chocolate cream.",
      "Step 10: Slice and serve."
    ]
  },

  {
    id: 7,
    title: "Ice Cream",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb",
    category: "Dessert",
    time: "6 hours",
    ingredients: [
      "Milk",
      "Sugar",
      "Vanilla essence",
      "Cream"
    ],
    steps: [
      "Step 1: Boil milk and cool it.",
      "Step 2: Add sugar and vanilla essence.",
      "Step 3: Whip cream separately.",
      "Step 4: Mix cream with milk mixture.",
      "Step 5: Pour into container.",
      "Step 6: Freeze for 6 hours.",
      "Step 7: Scoop and serve chilled."
    ]
  },

  {
    id: 8,
    title: "Pancakes",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93",
    category: "Breakfast",
    time: "20 mins",
    ingredients: [
      "Flour",
      "Milk",
      "Eggs",
      "Sugar",
      "Butter"
    ],
    steps: [
      "Step 1: Mix flour, milk, and eggs.",
      "Step 2: Add sugar and whisk well.",
      "Step 3: Heat butter on pan.",
      "Step 4: Pour batter onto pan.",
      "Step 5: Cook until bubbles appear.",
      "Step 6: Flip pancake carefully.",
      "Step 7: Cook other side.",
      "Step 8: Serve with honey or syrup."
    ]
  },{
  id: 9,
  title: "Fried Rice",
  image: "https://images.unsplash.com/photo-1512058564366-18510be2db19",
  category: "Chinese",
  time: "25 mins",
  ingredients: [
    "Rice",
    "Carrot",
    "Beans",
    "Soy sauce",
    "Spring onion"
  ],
  steps: [
    "Step 1: Cook rice and cool completely.",
    "Step 2: Heat oil in wok.",
    "Step 3: Add chopped vegetables.",
    "Step 4: Stir fry for 5 minutes.",
    "Step 5: Add cooked rice.",
    "Step 6: Pour soy sauce.",
    "Step 7: Mix well on high flame.",
    "Step 8: Garnish with spring onions.",
    "Step 9: Serve hot."
  ]
},

{
  id: 10,
  title: "Noodles",
  image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841",
  category: "Chinese",
  time: "20 mins",
  ingredients: [
    "Noodles",
    "Capsicum",
    "Carrot",
    "Soy sauce",
    "Pepper"
  ],
  steps: [
    "Step 1: Boil noodles until soft.",
    "Step 2: Drain water and keep aside.",
    "Step 3: Heat oil in pan.",
    "Step 4: Add vegetables and stir fry.",
    "Step 5: Add sauces and pepper.",
    "Step 6: Add boiled noodles.",
    "Step 7: Toss well for 3 minutes.",
    "Step 8: Serve hot."
  ]
},

{
  id: 11,
  title: "Caesar Salad",
  image: "https://images.unsplash.com/photo-1546793665-c74683f339c1",
  category: "Salad",
  time: "15 mins",
  ingredients: [
    "Lettuce",
    "Croutons",
    "Cheese",
    "Olive oil",
    "Pepper"
  ],
  steps: [
    "Step 1: Wash lettuce thoroughly.",
    "Step 2: Chop lettuce into pieces.",
    "Step 3: Add croutons and cheese.",
    "Step 4: Pour olive oil dressing.",
    "Step 5: Sprinkle pepper.",
    "Step 6: Toss gently.",
    "Step 7: Serve fresh."
  ]
},

{
  id: 12,
  title: "Tacos",
  image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85",
  category: "Mexican",
  time: "25 mins",
  ingredients: [
    "Tortilla",
    "Chicken",
    "Onion",
    "Cheese",
    "Sauce"
  ],
  steps: [
    "Step 1: Cook chicken with spices.",
    "Step 2: Heat tortilla lightly.",
    "Step 3: Add chicken filling.",
    "Step 4: Add onions and cheese.",
    "Step 5: Drizzle sauce on top.",
    "Step 6: Fold taco carefully.",
    "Step 7: Serve immediately."
  ]
},

{
  id: 13,
  title: "Sushi",
  image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c",
  category: "Japanese",
  time: "40 mins",
  ingredients: [
    "Rice",
    "Seaweed",
    "Fish",
    "Cucumber",
    "Soy sauce"
  ],
  steps: [
    "Step 1: Cook sushi rice.",
    "Step 2: Place seaweed sheet on mat.",
    "Step 3: Spread rice evenly.",
    "Step 4: Add fish and cucumber.",
    "Step 5: Roll tightly.",
    "Step 6: Slice into pieces.",
    "Step 7: Serve with soy sauce."
  ]
},

{
  id: 14,
  title: "Dosa",
  image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976",
  category: "Indian",
  time: "30 mins",
  ingredients: [
    "Rice batter",
    "Oil",
    "Potato masala"
  ],
  steps: [
    "Step 1: Heat dosa pan.",
    "Step 2: Pour batter in center.",
    "Step 3: Spread in circular motion.",
    "Step 4: Add oil around edges.",
    "Step 5: Cook until crispy.",
    "Step 6: Add potato masala.",
    "Step 7: Fold dosa and serve."
  ]
},

{
  id: 15,
  title: "Idli",
  image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0",
  category: "Indian",
  time: "25 mins",
  ingredients: [
    "Rice batter",
    "Salt",
    "Oil"
  ],
  steps: [
    "Step 1: Grease idli plates.",
    "Step 2: Pour batter into molds.",
    "Step 3: Steam for 12 minutes.",
    "Step 4: Remove carefully.",
    "Step 5: Serve with chutney."
  ]
},

{
  id: 16,
  title: "Samosa",
  image: "https://images.unsplash.com/photo-1601050690597-df0568f70950",
  category: "Snacks",
  time: "35 mins",
  ingredients: [
    "Potato",
    "Flour",
    "Oil",
    "Spices"
  ],
  steps: [
    "Step 1: Prepare potato filling.",
    "Step 2: Make samosa dough.",
    "Step 3: Roll dough into cone shape.",
    "Step 4: Fill potato mixture.",
    "Step 5: Seal edges properly.",
    "Step 6: Deep fry until golden.",
    "Step 7: Serve with chutney."
  ]
},

{
  id: 17,
  title: "Chicken Curry",
  image: "https://images.unsplash.com/photo-1604908176997-431b1d6d58a8",
  category: "Indian",
  time: "50 mins",
  ingredients: [
    "Chicken",
    "Onion",
    "Tomato",
    "Spices"
  ],
  steps: [
    "Step 1: Heat oil in pan.",
    "Step 2: Fry onions until brown.",
    "Step 3: Add tomatoes and spices.",
    "Step 4: Add chicken pieces.",
    "Step 5: Cook for 20 minutes.",
    "Step 6: Add water if needed.",
    "Step 7: Garnish and serve hot."
  ]
},

{
  id: 18,
  title: "Grilled Sandwich",
  image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af",
  category: "Snacks",
  time: "15 mins",
  ingredients: [
    "Bread",
    "Cheese",
    "Tomato",
    "Butter"
  ],
  steps: [
    "Step 1: Butter bread slices.",
    "Step 2: Add vegetables and cheese.",
    "Step 3: Cover with another slice.",
    "Step 4: Grill until golden brown.",
    "Step 5: Cut and serve hot."
  ]
},

{
  id: 19,
  title: "Momos",
  image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec",
  category: "Chinese",
  time: "40 mins",
  ingredients: [
    "Flour",
    "Vegetables",
    "Sauce"
  ],
  steps: [
    "Step 1: Prepare momos dough.",
    "Step 2: Make vegetable filling.",
    "Step 3: Roll dough into circles.",
    "Step 4: Add filling inside.",
    "Step 5: Seal momos carefully.",
    "Step 6: Steam for 15 minutes.",
    "Step 7: Serve with spicy sauce."
  ]
},

{
  id: 20,
  title: "Cupcake",
  image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d",
  category: "Dessert",
  time: "35 mins",
  ingredients: [
    "Flour",
    "Sugar",
    "Butter",
    "Cream"
  ],
  steps: [
    "Step 1: Prepare cupcake batter.",
    "Step 2: Fill cupcake molds.",
    "Step 3: Bake for 20 minutes.",
    "Step 4: Cool completely.",
    "Step 5: Decorate with cream.",
    "Step 6: Serve fresh."
  ]
},
{
  id: 21,
  title: "Paneer Butter Masala",
  image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7",
  category: "Indian",
  time: "40 mins",
  ingredients: [
    "Paneer",
    "Butter",
    "Tomato",
    "Cream",
    "Spices"
  ],
  steps: [
    "Step 1: Heat butter in pan.",
    "Step 2: Fry onions and tomatoes.",
    "Step 3: Blend into smooth paste.",
    "Step 4: Add spices and cream.",
    "Step 5: Add paneer cubes.",
    "Step 6: Cook for 10 minutes.",
    "Step 7: Garnish and serve hot."
  ]
},

{
  id: 22,
  title: "Mushroom Soup",
  image: "https://images.unsplash.com/photo-1547592180-85f173990554",
  category: "Soup",
  time: "30 mins",
  ingredients: [
    "Mushroom",
    "Butter",
    "Milk",
    "Pepper",
    "Salt"
  ],
  steps: [
    "Step 1: Wash and chop mushrooms.",
    "Step 2: Heat butter in pan.",
    "Step 3: Sauté mushrooms.",
    "Step 4: Add milk and boil.",
    "Step 5: Blend lightly.",
    "Step 6: Add pepper and salt.",
    "Step 7: Serve hot."
  ]
},

{
  id: 23,
  title: "Falafel",
  image: "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c",
  category: "Middle Eastern",
  time: "35 mins",
  ingredients: [
    "Chickpeas",
    "Garlic",
    "Onion",
    "Parsley",
    "Oil"
  ],
  steps: [
    "Step 1: Soak chickpeas overnight.",
    "Step 2: Grind with spices.",
    "Step 3: Shape into balls.",
    "Step 4: Heat oil in pan.",
    "Step 5: Fry until crispy.",
    "Step 6: Drain excess oil.",
    "Step 7: Serve with dip."
  ]
},

{
  id: 24,
  title: "Hot Dog",
  image: "https://images.unsplash.com/photo-1612392062798-4b7d3db59d0c",
  category: "Fast Food",
  time: "15 mins",
  ingredients: [
    "Hot dog bun",
    "Sausage",
    "Mustard",
    "Onion"
  ],
  steps: [
    "Step 1: Heat sausage properly.",
    "Step 2: Toast hot dog buns.",
    "Step 3: Place sausage inside bun.",
    "Step 4: Add mustard and onions.",
    "Step 5: Serve immediately."
  ]
},

{
  id: 25,
  title: "Donuts",
  image: "https://images.unsplash.com/photo-1551024506-0bccd828d307",
  category: "Dessert",
  time: "1 hour",
  ingredients: [
    "Flour",
    "Sugar",
    "Yeast",
    "Milk",
    "Chocolate"
  ],
  steps: [
    "Step 1: Prepare donut dough.",
    "Step 2: Let dough rise.",
    "Step 3: Cut donut shapes.",
    "Step 4: Deep fry until golden.",
    "Step 5: Cool slightly.",
    "Step 6: Dip in chocolate.",
    "Step 7: Serve fresh."
  ]
},

{
  id: 26,
  title: "Spring Rolls",
  image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143",
  category: "Chinese",
  time: "30 mins",
  ingredients: [
    "Spring roll sheets",
    "Vegetables",
    "Soy sauce",
    "Oil"
  ],
  steps: [
    "Step 1: Prepare vegetable filling.",
    "Step 2: Place filling in sheets.",
    "Step 3: Roll tightly.",
    "Step 4: Seal edges with flour paste.",
    "Step 5: Heat oil.",
    "Step 6: Fry until crispy.",
    "Step 7: Serve hot."
  ]
},

{
  id: 27,
  title: "Lasagna",
  image: "https://images.unsplash.com/photo-1619895092538-128341789043",
  category: "Italian",
  time: "1 hour",
  ingredients: [
    "Lasagna sheets",
    "Cheese",
    "Tomato sauce",
    "Vegetables"
  ],
  steps: [
    "Step 1: Prepare tomato sauce.",
    "Step 2: Boil lasagna sheets.",
    "Step 3: Layer sauce and sheets.",
    "Step 4: Add cheese layers.",
    "Step 5: Bake for 40 minutes.",
    "Step 6: Cool slightly.",
    "Step 7: Slice and serve."
  ]
},

{
  id: 28,
  title: "Apple Pie",
  image: "https://images.unsplash.com/photo-1568571780765-9276ac8b75a2",
  category: "Dessert",
  time: "50 mins",
  ingredients: [
    "Apple",
    "Flour",
    "Butter",
    "Sugar"
  ],
  steps: [
    "Step 1: Prepare pie crust.",
    "Step 2: Slice apples thinly.",
    "Step 3: Mix apples with sugar.",
    "Step 4: Fill crust with apples.",
    "Step 5: Cover with top crust.",
    "Step 6: Bake until golden.",
    "Step 7: Serve warm."
  ]
},

{
  id: 29,
  title: "Omelette",
  image: "https://images.unsplash.com/photo-1510693206972-df098062cb71",
  category: "Breakfast",
  time: "10 mins",
  ingredients: [
    "Eggs",
    "Onion",
    "Pepper",
    "Butter"
  ],
  steps: [
    "Step 1: Crack eggs into bowl.",
    "Step 2: Add onions and pepper.",
    "Step 3: Beat mixture well.",
    "Step 4: Heat butter in pan.",
    "Step 5: Pour egg mixture.",
    "Step 6: Fold omelette carefully.",
    "Step 7: Serve hot."
  ]
},

{
  id: 30,
  title: "Milkshake",
  image: "https://images.unsplash.com/photo-1577805947697-89e18249d767",
  category: "Drinks",
  time: "10 mins",
  ingredients: [
    "Milk",
    "Ice cream",
    "Sugar",
    "Chocolate syrup"
  ],
  steps: [
    "Step 1: Add milk into blender.",
    "Step 2: Add ice cream and sugar.",
    "Step 3: Blend until smooth.",
    "Step 4: Pour into glass.",
    "Step 5: Add chocolate syrup.",
    "Step 6: Serve chilled."
  ]
}
];

export default recipes;