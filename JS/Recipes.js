// receipe data
const recipes = [
    //breakfast recipes
    {
        id: 1,
        title: "Avocado Toast",
        category: "breakfast",
        description: "Crispy toast topped with creamy avocado and optional toppings.",
        image: "Images/breakfast/ava.jpg",
        ingredients: [
        "2 slices whole grain bread",
        "1 ripe avocado",
        "1 tsp lemon juice",
        "Salt to taste",
        "Black pepper to taste",
        "Optional: chili flakes, cherry tomatoes, or poached egg"
    ],
    steps: [
        "Toast the bread slices until golden brown.",
        "Mash the avocado in a bowl and mix with lemon juice, salt, and pepper.",
        "Spread the avocado mixture over the toasted bread.",
        "Top with chili flakes, cherry tomatoes, or a poached egg if desired.",
        "Serve immediately."
    ],
    nutrition: {
        Calories: "320 kcal",
        Protein: "9g",
        Carbs: "34g",
        Fat: "18g"
        }
    },
    {
        id: 2,
        title: "Overnight Oats",
        category: "breakfast",
        description: "Make-ahead oats soaked in milk with fresh fruits and nuts for a nutritious start.",
        image: "Images/breakfast/Overnight.jpg",
        ingredients: [
        "1/2 cup rolled oats",
        "1/2 cup milk (dairy or plant-based)",
        "1/4 cup Greek yogurt",
        "1 tbsp chia seeds",
        "1 tbsp honey or maple syrup",
        "1/4 cup fresh fruits (berries, banana, or mango)"
    ],
    steps: [
        "In a jar or bowl, combine oats, milk, yogurt, chia seeds, and sweetener.",
        "Mix well, cover, and refrigerate overnight (or at least 4 hours).",
        "In the morning, stir the oats and top with fresh fruits.",
        "Enjoy chilled."
    ],
    nutrition: {
        Calories: "280 kcal",
        Protein: "11g",
        Carbs: "40g",
        Fat: "8g"
        }
    },
    {
        id: 3,
        title: "Smoothie Bowl",
        category: "breakfast",
        description: "A thick and creamy smoothie served in a bowl with a variety of healthy toppings.",
        image: "Images/breakfast/smoothie.jpg",
        ingredients: [
        "1 frozen banana",
        "1/2 cup frozen berries",
        "1/2 cup Greek yogurt (or plant-based alternative)",
        "1/4 cup almond milk",
        "Toppings: granola, sliced fruits, chia seeds, coconut flakes"
    ],
    steps: [
        "In a blender, combine banana, frozen berries, yogurt, and almond milk.",
        "Blend until smooth and thick.",
        "Pour the mixture into a bowl.",
        "Top with granola, sliced fruits, chia seeds, and coconut flakes.",
        "Serve immediately."
    ],
    nutrition: {
        Calories: "300 kcal",
        Protein: "10g",
        Carbs: "50g",
        Fat: "7g"
        }
    },
    {
        id: 4,
        title: "Greek Yogurt Parfait",
        category: "breakfast",
        description: "Layers of creamy Greek yogurt, crunchy granola, and fresh berries for a quick and healthy breakfast.",
        image: "Images/breakfast/Greek Yogurt Parfait.jpeg",
        ingredients: [
        "1 cup Greek yogurt",
        "1/2 cup granola",
        "1/2 cup mixed berries (strawberries, blueberries, raspberries)",
        "1 tbsp honey or maple syrup",
        "Optional: nuts or chia seeds for topping"
    ],
    steps: [
        "Spoon a layer of Greek yogurt into a glass or bowl.",
        "Add a layer of granola and then a layer of mixed berries.",
        "Repeat the layers until all ingredients are used.",
        "Drizzle with honey or maple syrup.",
        "Top with nuts or chia seeds if desired and serve."
    ],
    nutrition: {
        Calories: "280 kcal",
        Protein: "14g",
        Carbs: "35g",
        Fat: "9g"
        }
    },
    {
        id: 5,
        title: "Egg Muffins",
        category: "breakfast",
        description: "Baked egg muffins loaded with veggies and cheese, perfect for meal prep.",
        image: "Images/breakfast/Egg Muffins.jpg",
        ingredients: [
        "6 large eggs",
        "1/4 cup milk",
        "1/2 cup chopped spinach",
        "1/4 cup diced bell peppers",
        "1/4 cup shredded cheese",
        "Salt and pepper to taste",
        "Optional: diced onions, mushrooms, or cooked bacon"
    ],
    steps: [
        "Preheat oven to 180°C (350°F) and grease a muffin tin.",
        "In a bowl, whisk together eggs, milk, salt, and pepper.",
        "Add spinach, bell peppers, cheese, and other optional fillings.",
        "Pour the mixture evenly into the muffin tin cups.",
        "Bake for 18–20 minutes, until eggs are set.",
        "Cool slightly, then remove and serve warm."
    ],
    nutrition: {
        Calories: "200 kcal (per 2 muffins)",
        Protein: "14g",
        Carbs: "3g",
        Fat: "14g"
        }
    },
    {
        id: 6,
        title: "Banana Pancakes",
        category: "breakfast",
        description: "Fluffy pancakes made with ripe bananas and eggs, served with your favorite toppings.",
        image: "Images/breakfast/banana.jpg",
        ingredients: [
        "1 ripe banana",
        "2 eggs",
        "1/4 cup rolled oats (optional, for texture)",
        "1/2 tsp baking powder",
        "1/2 tsp cinnamon",
        "Butter or oil for cooking",
        "Optional toppings: maple syrup, honey, or fresh fruits"
    ],
    steps: [
        "Mash the banana in a bowl until smooth.",
        "Add eggs, oats, baking powder, and cinnamon. Mix well to form a batter.",
        "Heat a non-stick pan and lightly grease with butter or oil.",
        "Pour small portions of batter to form pancakes.",
        "Cook for 2–3 minutes on each side until golden brown.",
        "Serve warm with your favorite toppings."
    ],
    nutrition: {
        Calories: "270 kcal (per serving of 3 pancakes)",
        Protein: "10g",
        Carbs: "38g",
        Fat: "9g"
        }
    },
    {
        id: 7,
        title: "Mango Chia Pudding",
        category: "breakfast",
        description: "A refreshing chia seed pudding made with mango puree and coconut milk, perfect for a light breakfast.",
        image: "Images/breakfast/Mango Chia Pudding.jpg",
        ingredients: [
        "1 cup Greek yogurt",
        "1/2 cup granola",
        "1/2 cup mixed berries (strawberries, blueberries, raspberries)",
        "1 tbsp honey or maple syrup",
        "Optional: nuts or chia seeds for topping"
    ],
    steps: [
        "Spoon a layer of Greek yogurt into a glass or bowl.",
        "Add a layer of granola and then a layer of mixed berries.",
        "Repeat the layers until all ingredients are used.",
        "Drizzle with honey or maple syrup.",
        "Top with nuts or chia seeds if desired and serve."
    ],
    nutrition: {
        Calories: "280 kcal",
        Protein: "14g",
        Carbs: "35g",
        Fat: "9g"
        }
    },
    {
        id: 8,
        title: "Oatmeal with Fresh Fruits",
        category: "breakfast",
        description: "Warm and comforting oatmeal topped with fresh fruits and a drizzle of honey.",
        image: "Images/breakfast/Oatmeal with Fresh Fruits.jpg",
        ingredients: [
        "1 cup rolled oats",
        "2 cups water or milk (dairy/plant-based)",
        "1 tbsp honey or maple syrup",
        "1/2 tsp cinnamon",
        "1/2 cup fresh fruits (banana, apple slices, or berries)",
        "Optional: nuts or seeds for topping"
    ],
    steps: [
        "In a saucepan, bring water or milk to a boil.",
        "Add oats and reduce heat to simmer for 5–7 minutes, stirring occasionally.",
        "Stir in honey or maple syrup and cinnamon.",
        "Transfer oatmeal to a bowl and top with fresh fruits.",
        "Add nuts or seeds for extra crunch and serve warm."
    ],
    nutrition: {
        Calories: "290 kcal",
        Protein: "9g",
        Carbs: "52g",
        Fat: "6g"
        }
    },
    {
        id: 9,
        title: "Quinoa Salad",
        category: "lunch",
        description: "A light and refreshing quinoa salad with fresh vegetables and a lemon vinaigrette.",
        image: "Images/lunch/Quinoa Salad.jpeg",
        ingredients: [
        "1 cup cooked quinoa",
        "1/2 cup cherry tomatoes, halved",
        "1/2 cup cucumber, diced",
        "1/4 cup red onion, finely chopped",
        "1/4 cup feta cheese, crumbled",
        "2 tbsp olive oil",
        "1 tbsp lemon juice",
        "Salt and pepper to taste",
        "Optional: fresh parsley or mint for garnish"
    ],
    steps: [
        "Cook quinoa according to package instructions and let it cool.",
        "In a large bowl, combine quinoa, cherry tomatoes, cucumber, red onion, and feta cheese.",
        "Drizzle with olive oil and lemon juice.",
        "Season with salt and pepper, then toss to combine.",
        "Garnish with parsley or mint before serving."
    ],
    nutrition: {
        Calories: "320 kcal",
        Protein: "11g",
        Carbs: "42g",
        Fat: "12g"
        }
    },
    {
        id: 10,
        title: "Grilled Chicken Wrap",
        category: "lunch",
        description: "A healthy and satisfying wrap filled with grilled chicken, fresh veggies, and a light dressing.",
        image: "Images/lunch/Grilled Chicken Wrap.jpg",
        ingredients: [
        "1 large whole wheat tortilla",
        "1/2 cup grilled chicken breast, sliced",
        "1/4 cup lettuce, shredded",
        "1/4 cup cucumber, sliced",
        "2 tbsp Greek yogurt or mayonnaise",
        "1 tbsp shredded cheese (optional)",
        "Salt and pepper to taste"
    ],
    steps: [
        "Warm the tortilla slightly in a pan or microwave.",
        "Spread Greek yogurt or mayonnaise over the tortilla.",
        "Layer grilled chicken, lettuce, cucumber, and cheese on top.",
        "Season with salt and pepper.",
        "Roll the tortilla tightly into a wrap and slice in half.",
        "Serve immediately."
    ],
    nutrition: {
        Calories: "350 kcal",
        Protein: "28g",
        Carbs: "35g",
        Fat: "11g"
        }
    },
    {
        id: 11,
        title: "Veggie Buddha Bowl",
        category: "lunch",
        description: "A colorful bowl packed with quinoa, roasted chickpeas, and a variety of fresh and cooked vegetables.",
        image: "Images/lunch/Veggie Buddha Bow.jpg",
        ingredients: [
        "1/2 cup cooked quinoa or brown rice",
        "1/2 cup roasted chickpeas",
        "1/2 cup steamed broccoli",
        "1/2 cup roasted sweet potatoes",
        "1/4 cup shredded carrots",
        "1/4 avocado, sliced",
        "2 tbsp tahini or lemon dressing",
        "Optional: sesame seeds for garnish"
    ],
    steps: [
        "Prepare quinoa or brown rice as a base.",
        "Roast chickpeas and sweet potatoes until golden and tender.",
        "Steam broccoli until bright green and slightly soft.",
        "Arrange quinoa, chickpeas, broccoli, sweet potatoes, carrots, and avocado in a bowl.",
        "Drizzle with tahini or lemon dressing.",
        "Sprinkle sesame seeds on top and serve."
    ],
    nutrition: {
        Calories: "380 kcal",
        Protein: "13g",
        Carbs: "55g",
        Fat: "14g"
        }
    },
    {
        id: 12,
        title: "Mediterranean Chickpea Salad",
        category: "lunch",
        description: "A refreshing salad with chickpeas, cucumbers, tomatoes, and a tangy dressing.",
        image: "Images/lunch/Mediterranean Chickpea Salad.jpg",
        ingredients: [
        "1 can (15 oz) chickpeas, drained and rinsed",
        "1/2 cup cherry tomatoes, halved",
        "1/2 cup cucumber, diced",
        "1/4 cup red onion, finely chopped",
        "1/4 cup Kalamata olives, sliced",
        "1/4 cup feta cheese, crumbled",
        "2 tbsp olive oil",
        "1 tbsp lemon juice",
        "1/2 tsp dried oregano",
        "Salt and pepper to taste"
    ],
    steps: [
        "In a large bowl, combine chickpeas, cherry tomatoes, cucumber, red onion, olives, and feta cheese.",
        "Drizzle with olive oil and lemon juice.",
        "Sprinkle oregano, salt, and pepper.",
        "Toss everything together until well mixed.",
        "Chill for 15 minutes before serving for best flavor."
    ],
    nutrition: {
        Calories: "310 kcal",
        Protein: "12g",
        Carbs: "35g",
        Fat: "14g"
        }
    },
    {
        id: 13,
        title: "Zucchini Noodles with Pesto",
        category: "lunch",
        description: "Spiralized zucchini noodles tossed in a flavorful pesto sauce.",
        image: "Images/lunch/Zucchini Noodles with Pesto.jpg",
        ingredients: [
        "2 medium zucchinis (spiralized into noodles)",
        "1/4 cup pesto sauce",
        "1 tbsp olive oil",
        "1/4 cup cherry tomatoes, halved",
        "2 tbsp grated Parmesan cheese",
        "Salt and pepper to taste",
        "Optional: pine nuts for garnish"
    ],
    steps: [
        "Heat olive oil in a pan over medium heat.",
        "Add zucchini noodles and sauté for 2–3 minutes until slightly tender.",
        "Stir in pesto sauce and cherry tomatoes.",
        "Cook for another 1–2 minutes, mixing well.",
        "Remove from heat, sprinkle Parmesan cheese on top.",
        "Garnish with pine nuts if desired and serve warm."
    ],
    nutrition: {
        Calories: "250 kcal",
        Protein: "8g",
        Carbs: "12g",
        Fat: "20g"
        }
    },
    {
        id: 14,
        title: "Lentil & Veggie Stew",
        category: "lunch",
        description: "A hearty and nutritious lentil stew packed with vegetables and spices.",
        image: "Images/lunch/Lentil & Veggie Stew.jpg",
        ingredients: [
        "1 cup dried lentils, rinsed",
        "1 carrot, diced",
        "1 potato, diced",
        "1/2 cup celery, chopped",
        "1/2 cup onion, chopped",
        "2 garlic cloves, minced",
        "1 can (14 oz) diced tomatoes",
        "4 cups vegetable broth",
        "1 tsp cumin",
        "1 tsp paprika",
        "Salt and pepper to taste",
        "1 tbsp olive oil"
    ],
    steps: [
        "Heat olive oil in a pot and sauté onion, garlic, carrot, celery, and potato for 5 minutes.",
        "Add cumin, paprika, salt, and pepper, then stir well.",
        "Add lentils, diced tomatoes, and vegetable broth.",
        "Bring to a boil, then reduce heat and simmer for 30–35 minutes until lentils and veggies are tender.",
        "Adjust seasoning if needed and serve warm."
    ],
    nutrition: {
        Calories: "340 kcal",
        Protein: "16g",
        Carbs: "55g",
        Fat: "7g"
        }
    },
    {
        id: 15,
        title: "Stuffed Bell Peppers",
        category: "lunch",
        description: "Bell peppers stuffed with a flavorful mixture of rice, beans, and vegetables, baked to perfection.",
        image: "Images/lunch/Stuffed Bell Peppers.jpg",
        ingredients: [
        "4 large bell peppers (any color)",
        "1 cup cooked rice or quinoa",
        "1/2 cup black beans, rinsed and drained",
        "1/2 cup corn kernels",
        "1/2 cup diced tomatoes",
        "1/4 cup onion, finely chopped",
        "1/2 cup shredded cheese (optional)",
        "1 tsp cumin",
        "1 tsp paprika",
        "Salt and pepper to taste",
        "1 tbsp olive oil"
    ],
    steps: [
        "Preheat oven to 180°C (350°F).",
        "Cut the tops off the bell peppers and remove seeds.",
        "In a pan, heat olive oil and sauté onion until soft.",
        "Add rice, beans, corn, tomatoes, cumin, paprika, salt, and pepper. Stir to combine.",
        "Stuff the bell peppers with the mixture and place them in a baking dish.",
        "Top with shredded cheese if desired.",
        "Bake for 25–30 minutes until peppers are tender.",
        "Serve warm."
    ],
    nutrition: {
        Calories: "320 kcal (per pepper)",
        Protein: "12g",
        Carbs: "52g",
        Fat: "9g"
        }
    },
    {
        id: 16,
        title: "Grilled Veggie Sandwich",
        category: "lunch",
        description: "A delicious sandwich filled with grilled vegetables and a spread of hummus or pesto.",
        image: "Images/lunch/Grilled Veggie Sandwich.jpg",
        ingredients: [
        "2 slices whole grain bread",
        "1/4 cup zucchini, sliced",
        "1/4 cup bell peppers, sliced",
        "1/4 cup eggplant, sliced",
        "2 tbsp hummus or pesto",
        "1 tbsp olive oil",
        "Salt and pepper to taste",
        "Optional: a slice of mozzarella or cheddar cheese"
    ],
    steps: [
        "Brush zucchini, bell peppers, and eggplant with olive oil, then season with salt and pepper.",
        "Grill the veggies until tender and slightly charred.",
        "Toast the bread slices lightly.",
        "Spread hummus or pesto on one slice of bread.",
        "Layer the grilled veggies (and cheese if using) on top.",
        "Close the sandwich with the second slice of bread.",
        "Grill the sandwich for 2–3 minutes on each side until golden and warm.",
        "Serve hot."
    ],
    nutrition: {
        Calories: "330 kcal",
        Protein: "11g",
        Carbs: "42g",
        Fat: "14g"
        }
    },
    {
        id: 17,
        title: "Baked Salmon with Veggies",
        category: "dinner",
        description: "A simple and healthy baked salmon dish served with roasted vegetables.",
        image: "Images/dinner/Baked Salmon with Veggies.jpg",
        ingredients: [
        "2 salmon fillets",
        "1 cup broccoli florets",
        "1 cup zucchini slices",
        "1/2 cup cherry tomatoes",
        "2 tbsp olive oil",
        "1 tbsp lemon juice",
        "2 garlic cloves, minced",
        "1/2 tsp dried oregano",
        "Salt and pepper to taste"
    ],
    steps: [
        "Preheat oven to 200°C (400°F).",
        "Place salmon fillets on a baking tray lined with parchment paper.",
        "Arrange broccoli, zucchini, and cherry tomatoes around the salmon.",
        "In a small bowl, mix olive oil, lemon juice, garlic, oregano, salt, and pepper.",
        "Drizzle the mixture over the salmon and veggies.",
        "Bake for 15–18 minutes until salmon is cooked through and veggies are tender.",
        "Serve warm."
    ],
    nutrition: {
        Calories: "420 kcal (per serving)",
        Protein: "35g",
        Carbs: "12g",
        Fat: "26g"
        }
    },
    {
        id: 18,
        title: "Grilled Tofu with Veggies",
        category: "dinner",
        description: "Marinated tofu grilled to perfection, served with a side of colorful vegetables.",
        image: "Images/dinner/Grilled Tofu with Veggies.jpeg",
        ingredients: [
        "200g firm tofu, sliced into cubes or slabs",
        "1 cup bell peppers, sliced",
        "1 cup zucchini, sliced",
        "1/2 cup broccoli florets",
        "2 tbsp soy sauce",
        "1 tbsp olive oil",
        "1 tbsp lemon juice",
        "1/2 tsp garlic powder",
        "Salt and pepper to taste"
    ],
    steps: [
        "Press tofu with a paper towel to remove excess moisture.",
        "In a bowl, mix soy sauce, olive oil, lemon juice, garlic powder, salt, and pepper.",
        "Marinate tofu slices in the mixture for 15–20 minutes.",
        "Heat a grill pan and cook tofu until golden and slightly charred on both sides.",
        "Grill the veggies until tender and slightly smoky.",
        "Serve tofu with grilled veggies on the side or over rice/quinoa."
    ],
    nutrition: {
        Calories: "300 kcal",
        Protein: "18g",
        Carbs: "14g",
        Fat: "18g"
        }
    },
    {
        id: 19,
        title: "Cauliflower Rice Stir-Fry",
        category: "dinner",
        description: "A low-carb stir-fry made with cauliflower rice and mixed vegetables, flavored with soy sauce and sesame oil.",
        image: "Images/dinner/Cauliflower Rice Stir-Fry.jpg",
        ingredients: [
        "2 cups cauliflower rice",
        "1/2 cup carrots, diced",
        "1/2 cup bell peppers, diced",
        "1/4 cup peas",
        "2 garlic cloves, minced",
        "2 tbsp soy sauce (or tamari for gluten-free)",
        "1 tbsp sesame oil (or olive oil)",
        "1/2 tsp ginger, grated",
        "1 green onion, chopped",
        "Optional: scrambled egg or tofu for protein"
    ],
    steps: [
        "Heat sesame oil in a pan over medium heat.",
        "Add garlic and ginger, sauté until fragrant.",
        "Add carrots, bell peppers, and peas. Cook for 3–4 minutes until tender.",
        "Stir in cauliflower rice and soy sauce. Cook for another 5 minutes, stirring often.",
        "Add scrambled egg or tofu if desired.",
        "Garnish with chopped green onion and serve warm."
    ],
    nutrition: {
        Calories: "220 kcal",
        Protein: "7g",
        Carbs: "20g",
        Fat: "12g"
        }
    },
    {
        id: 20,
        title: "Vegetable Curry",
        category: "dinner",
        description: "A flavorful and hearty vegetable curry made with a variety of fresh vegetables and coconut milk.",
        image: "Images/dinner/Vegetable Curry.jpg",
        ingredients: [
        "1 cup cauliflower florets",
        "1 cup diced carrots",
        "1 cup green beans, chopped",
        "1/2 cup peas",
        "1/2 cup onion, chopped",
        "2 garlic cloves, minced",
        "1 tbsp ginger, grated",
        "1 can (14 oz) coconut milk",
        "2 tbsp curry powder",
        "1 tbsp olive oil",
        "Salt and pepper to taste",
        "Optional: cilantro for garnish"
    ],
    steps: [
        "Heat olive oil in a large pan over medium heat.",
        "Add onion, garlic, and ginger; sauté until fragrant.",
        "Add curry powder and stir for 1 minute.",
        "Add all vegetables and cook for 5–7 minutes.",
        "Pour in coconut milk, bring to a simmer, and cook for 15 minutes until vegetables are tender.",
        "Season with salt and pepper.",
        "Garnish with cilantro and serve warm with rice or bread."
    ],
    nutrition: {
        Calories: "320 kcal",
        Protein: "8g",
        Carbs: "35g",
        Fat: "18g"
        }
    },
    {
        id: 21,
        title: "Spaghetti Squash with Tomato Sauce",
        category: "dinner",
        description: "Roasted spaghetti squash served with a rich and flavorful tomato sauce.",
        image: "Images/dinner/Spaghetti Squash with Tomato Sauce.jpg",
        ingredients: [
        "1 medium spaghetti squash",
        "1 cup tomato sauce (homemade or store-bought)",
        "1/2 cup onion, chopped",
        "2 garlic cloves, minced",
        "1 tbsp olive oil",
        "1/2 tsp dried oregano",
        "1/2 tsp dried basil",
        "Salt and pepper to taste",
        "Optional: grated Parmesan cheese for topping"
    ],
    steps: [
        "Preheat oven to 200°C (400°F).",
        "Cut the spaghetti squash in half, remove seeds, and drizzle with olive oil, salt, and pepper.",
        "Place squash cut-side down on a baking tray and bake for 30–40 minutes until tender.",
        "While squash is baking, heat olive oil in a pan, sauté onion and garlic until fragrant, then add tomato sauce, oregano, basil, salt, and pepper. Simmer for 10 minutes.",
        "Scrape the inside of the squash with a fork to create spaghetti-like strands.",
        "Top the squash with tomato sauce and sprinkle Parmesan cheese if desired.",
        "Serve warm."
    ],
    nutrition: {
        Calories: "250 kcal",
        Protein: "6g",
        Carbs: "40g",
        Fat: "8g"
        }
    },
    {
        id: 22,
        title: "Chicken & Veggie Skewers",
        category: "dinner",
        description: "Grilled chicken and vegetable skewers marinated in a flavorful blend of spices and herbs.",
        image: "Images/dinner/Chicken & Veggie Skewers.jpg",
        ingredients: [
        "2 chicken breasts, cut into cubes",
        "1 red bell pepper, cut into chunks",
        "1 yellow bell pepper, cut into chunks",
        "1 zucchini, sliced",
        "1 red onion, cut into chunks",
        "2 tbsp olive oil",
        "1 tbsp lemon juice",
        "1 tsp paprika",
        "1/2 tsp garlic powder",
        "Salt and pepper to taste",
        "Wooden or metal skewers"
    ],
    steps: [
        "If using wooden skewers, soak them in water for 30 minutes to prevent burning.",
        "In a bowl, mix olive oil, lemon juice, paprika, garlic powder, salt, and pepper.",
        "Marinate chicken cubes in the mixture for at least 20 minutes.",
        "Thread chicken and vegetables alternately onto skewers.",
        "Grill skewers on medium heat for 10–15 minutes, turning occasionally until chicken is cooked through.",
        "Serve warm with your choice of side or sauce."
    ],
    nutrition: {
        Calories: "350 kcal",
        Protein: "32g",
        Carbs: "12g",
        Fat: "18g"
        }
    },
    {
        id: 23,
        title: "Sweet Potato & Black Bean Chili",
        category: "dinner",
        description: "A hearty and flavorful chili made with sweet potatoes, black beans, and a blend of spices.",
        image: "Images/dinner/Sweet Potato & Black Bean Chili.jpg",
        ingredients: [
        "1 large sweet potato, peeled and diced",
        "1 can (15 oz) black beans, drained and rinsed",
        "1/2 cup onion, chopped",
        "2 garlic cloves, minced",
        "1 can (14 oz) diced tomatoes",
        "1 cup vegetable broth",
        "1 tbsp olive oil",
        "1 tsp chili powder",
        "1/2 tsp cumin",
        "Salt and pepper to taste",
        "Optional: cilantro for garnish"
    ],
    steps: [
        "Heat olive oil in a large pot over medium heat.",
        "Sauté onion and garlic until fragrant.",
        "Add sweet potato, chili powder, cumin, salt, and pepper. Stir for 2 minutes.",
        "Add black beans, diced tomatoes, and vegetable broth.",
        "Bring to a boil, then reduce heat and simmer for 20–25 minutes until sweet potatoes are tender.",
        "Garnish with cilantro and serve warm."
    ],
    nutrition: {
        Calories: "320 kcal",
        Protein: "10g",
        Carbs: "55g",
        Fat: "8g"
        }
    },
    {
        id: 24,
        title: "Turkey & Spinach Meatballs",
        category: "dinner",
        description: "Lean turkey meatballs mixed with fresh spinach and herbs, baked to perfection.",
        image: "Images/dinner/Turkey & Spinach Meatballs.jpg",
        ingredients: [
        "500g ground turkey",
        "1 cup fresh spinach, finely chopped",
        "1/4 cup breadcrumbs",
        "1/4 cup grated Parmesan cheese",
        "1 egg",
        "2 garlic cloves, minced",
        "1/2 tsp dried oregano",
        "Salt and pepper to taste",
        "1 tbsp olive oil for cooking"
    ],
    steps: [
        "Preheat oven to 200°C (400°F) and line a baking sheet with parchment paper.",
        "In a large bowl, mix ground turkey, spinach, breadcrumbs, Parmesan, egg, garlic, oregano, salt, and pepper.",
        "Form the mixture into small meatballs and place them on the baking sheet.",
        "Bake for 20–25 minutes until meatballs are cooked through and lightly browned.",
        "Optional: Sear meatballs in olive oil in a pan for 2–3 minutes for extra color before serving.",
        "Serve warm with your choice of sauce or side."
    ],
    nutrition: {
        Calories: "280 kcal (per 3 meatballs)",
        Protein: "22g",
        Carbs: "8g",
        Fat: "16g"
        }
    },
    {
        id: 25,
        title: "Energy Balls",
        category: "snack",
        description: "No-bake energy balls made with oats, nut butter, and chocolate chips.",
        image: "Images/snack/Energy Balls.jpg",
        ingredients: [
        "1 cup rolled oats",
        "1/2 cup peanut butter (or almond butter)",
        "1/3 cup honey or maple syrup",
        "1/4 cup mini chocolate chips",
        "2 tbsp chia seeds",
        "1/4 cup ground flaxseed",
        "1 tsp vanilla extract",
        "Pinch of salt"
    ],
    steps: [
        "In a large bowl, combine oats, peanut butter, honey, chia seeds, flaxseed, vanilla extract, and salt.",
        "Mix well until everything is combined.",
        "Fold in the chocolate chips.",
        "Chill the mixture in the refrigerator for 20–30 minutes for easier rolling.",
        "Roll into small bite-sized balls.",
        "Store in an airtight container in the fridge for up to 1 week."
    ],
    nutrition: {
        Calories: "120 kcal (per ball)",
        Protein: "4g",
        Carbs: "14g",
        Fat: "6g"
        }
    },
    {
        id: 26,
        title: "Homemade Granola Bars",
        category: "snack",
        description: "Healthy and delicious granola bars made with oats, nuts, and dried fruits.",
        image: "Images/snack/Homemade Granola Bars.jpg",
        ingredients: [
        "2 cups rolled oats",
        "1 cup nuts (almonds, cashews, or mixed), chopped",
        "1/2 cup honey or maple syrup",
        "1/2 cup peanut butter (or almond butter)",
        "1/3 cup dried fruits (raisins, cranberries, or chopped dates)",
        "1/4 cup mini chocolate chips (optional)",
        "1 tsp vanilla extract",
        "Pinch of salt"
    ],
    steps: [
        "Preheat oven to 175°C (350°F). Spread oats and nuts on a baking sheet and toast for 8–10 minutes.",
        "In a saucepan, heat honey and peanut butter over low heat until melted and combined.",
        "In a large bowl, mix toasted oats, nuts, dried fruits, vanilla extract, and salt.",
        "Pour the warm honey-peanut butter mixture over and stir well.",
        "Press mixture firmly into a lined baking pan.",
        "Sprinkle chocolate chips on top if using and press lightly.",
        "Refrigerate for 1–2 hours before cutting into bars.",
        "Store in an airtight container for up to a week."
    ],
    nutrition: {
        Calories: "180 kcal (per bar)",
        Protein: "6g",
        Carbs: "22g",
        Fat: "8g"
        }
    },
    {
        id: 27,
        title: "Green Detox Smoothie",
        category: "snack",
        description: "A refreshing and nutrient-packed green smoothie with spinach, cucumber, and chia seeds.",
        image: "Images/snack/Green Detox Smoothie.jpg",
        ingredients: [
        "1 cup spinach leaves",
        "1/2 cucumber, chopped",
        "1 green apple, cored and chopped",
        "1/2 lemon, juiced",
        "1 tbsp chia seeds",
        "1 cup coconut water (or plain water)",
        "Ice cubes as needed"
    ],
    steps: [
        "Add spinach, cucumber, green apple, lemon juice, chia seeds, and coconut water to a blender.",
        "Blend until smooth and creamy.",
        "Add ice cubes and blend again if you prefer a chilled smoothie.",
        "Pour into a glass and serve immediately."
    ],
    nutrition: {
        Calories: "140 kcal",
        Protein: "3g",
        Carbs: "30g",
        Fat: "2g"
        }
    },
    {
        id: 28,
        title: "Fruit Infused Water",
        category: "snack",
        description: "A refreshing and hydrating fruit-infused water with lemon, cucumber, and strawberries.",
        image: "Images/snack/Fruit Infused Water.jpg",
        ingredients: [
        "1 liter cold water",
        "1/2 lemon, sliced",
        "1/2 cucumber, sliced",
        "1/2 cup strawberries, sliced",
        "A few fresh mint leaves",
        "Ice cubes as needed"
    ],
    steps: [
        "Add lemon, cucumber, strawberries, and mint leaves to a large pitcher.",
        "Pour in cold water and stir gently.",
        "Add ice cubes and refrigerate for at least 1 hour to let flavors infuse.",
        "Serve chilled."
    ],
    nutrition: {
        Calories: "20 kcal",
        Protein: "0g",
        Carbs: "5g",
        Fat: "0g"
        }
    },
    {
        id: 29,
        title: "Banana Ice Cream",
        category: "snack",
        description: "A creamy and healthy banana ice cream made with just frozen bananas and optional mix-ins.",
        image: "Images/snack/Banana Ice Cream.jpg",
        ingredients: [
        "3 ripe bananas, sliced and frozen",
        "1 tbsp peanut butter (optional)",
        "1 tsp vanilla extract",
        "Toppings: chopped nuts, chocolate chips, or fresh berries"
    ],
    steps: [
        "Place frozen banana slices in a blender or food processor.",
        "Blend until smooth and creamy, scraping down the sides as needed.",
        "Add peanut butter and vanilla extract if desired, then blend again.",
        "Scoop into bowls and top with nuts, chocolate chips, or berries.",
        "Serve immediately as soft-serve or freeze for 1–2 hours for a firmer texture."
    ],
    nutrition: {
        Calories: "150 kcal (per serving)",
        Protein: "2g",
        Carbs: "35g",
        Fat: "2g"
        }
    },
    {
        id: 30,
        title: "Dark Chocolate Avocado Mousse",
        category: "snack",
        description: "A rich and creamy dark chocolate mousse made with ripe avocados and natural sweeteners.",
        image: "Images/snack/Dark Chocolate Avocado Mousse.jpg",
        ingredients: [
        "2 ripe avocados",
        "1/4 cup unsweetened cocoa powder",
        "1/4 cup dark chocolate chips (melted)",
        "1/4 cup honey or maple syrup",
        "1 tsp vanilla extract",
        "Pinch of salt",
        "Optional: fresh berries or shaved dark chocolate for topping"
    ],
    steps: [
        "Scoop avocado flesh into a blender or food processor.",
        "Add cocoa powder, melted dark chocolate, honey, vanilla extract, and salt.",
        "Blend until smooth and creamy, scraping down sides as needed.",
        "Taste and adjust sweetness if necessary.",
        "Chill for at least 30 minutes before serving.",
        "Top with berries or shaved dark chocolate if desired."
    ],
    nutrition: {
        Calories: "220 kcal",
        Protein: "3g",
        Carbs: "26g",
        Fat: "13g"
        }
    },
    {
        id: 31,
        title: "Baked Apple with Cinnamon",
        category: "snack",
        description: "A warm and comforting baked apple dessert topped with cinnamon and nuts.",
        image: "Images/snack/Baked Apple with Cinnamon.jpg",
        ingredients: [
        "2 large apples",
        "2 tbsp honey or maple syrup",
        "1 tsp ground cinnamon",
        "2 tbsp chopped walnuts or almonds (optional)",
        "1 tbsp raisins (optional)"
    ],
    steps: [
        "Preheat oven to 180°C (350°F).",
        "Core the apples, leaving the bottom intact to hold the filling.",
        "In a small bowl, mix honey, cinnamon, nuts, and raisins.",
        "Stuff the mixture into the apples.",
        "Place apples in a baking dish and bake for 25–30 minutes until tender.",
        "Serve warm, optionally with a dollop of Greek yogurt."
    ],
    nutrition: {
        Calories: "180 kcal",
        Protein: "2g",
        Carbs: "42g",
        Fat: "3g"
        }
    },
    {
        id: 32,
        title: "Coconut & Date Balls",
        category: "snack",
        description: "No-bake coconut and date energy balls, perfect for a quick and healthy snack.",
        image: "Images/snack/Coconut & Date Balls.jpg",
        ingredients: [
        "1 cup pitted dates",
        "1/2 cup shredded coconut (unsweetened)",
        "1/2 cup almonds or cashews",
        "1 tbsp cocoa powder (optional)",
        "1 tsp vanilla extract",
        "Pinch of salt"
    ],
    steps: [
        "Add dates, nuts, cocoa powder (if using), vanilla extract, and salt into a food processor.",
        "Blend until the mixture becomes sticky and well combined.",
        "Roll the mixture into small bite-sized balls.",
        "Coat each ball in shredded coconut.",
        "Refrigerate for 20–30 minutes before serving.",
        "Store in an airtight container in the fridge for up to 1 week."
    ],
    nutrition: {
        Calories: "110 kcal (per ball)",
        Protein: "2g",
        Carbs: "15g",
        Fat: "5g"
        }
    },
];

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const recipesGrid = document.getElementById("recipesGrid");

const recipeModal = document.getElementById("recipeModal");
const recipeTitle = document.getElementById("recipeTitle");
const recipeImage = document.getElementById("recipeImage");
const recipeIngredients = document.getElementById("recipeIngredients");
const recipeSteps = document.getElementById("recipeSteps");
const nutritionTableBody = document.querySelector("#nutritionTable tbody");
const closeBtn = document.querySelector(".close-btn");

function renderRecipes(filterText = "", filterCategory = "all") {
    recipesGrid.innerHTML = "";
    const filteredRecipes = recipes.filter(recipe => {
        const matchesText = recipe.title.toLowerCase().includes(filterText.toLowerCase());
        const matchesCategory = filterCategory === "all" || recipe.category === filterCategory;
        return matchesText && matchesCategory;
    });

    filteredRecipes.forEach(recipe => {
        const card = document.createElement("div");
        card.classList.add("recipe-card");
        card.setAttribute("data-category", recipe.category);

        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.title}">
            <div class="card-content">
                <h3>${recipe.title}</h3>
                <p class="recipe-description">${recipe.description}</p>
                <button class="view-btn" data-id="${recipe.id}">View Recipe</button>
            </div>
        `;

        recipesGrid.appendChild(card);
    });

    //view button events
    document.querySelectorAll(".view-btn").forEach(btn => {
        btn.addEventListener("click", e => {
            const id = parseInt(e.target.getAttribute("data-id"));
            openModal(id);
        });
    });
}


function openModal(id) {
    const recipe = recipes.find(r => r.id === id);
    if (!recipe) return;

    recipeTitle.textContent = recipe.title;
    recipeImage.src = recipe.image;
    recipeImage.alt = recipe.title;

    recipeIngredients.innerHTML = "";
    recipe.ingredients.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        recipeIngredients.appendChild(li);
    });

    recipeSteps.innerHTML = "";
    recipe.steps.forEach(step => {
        const li = document.createElement("li");
        li.textContent = step;
        recipeSteps.appendChild(li);
    });

    nutritionTableBody.innerHTML = "";
    for (const [key, value] of Object.entries(recipe.nutrition)) {
        const row = document.createElement("tr");
        row.innerHTML = `<td>${key}</td><td>${value}</td>`;
        nutritionTableBody.appendChild(row);
    }

    recipeModal.style.display = "flex";
}

// ===== CLOSE MODAL =====
closeBtn.addEventListener("click", () => {
    recipeModal.style.display = "none";
});

window.addEventListener("click", e => {
    if (e.target === recipeModal) {
        recipeModal.style.display = "none";
    }
});

// ===== FILTER EVENTS =====
searchInput.addEventListener("input", () => {
    renderRecipes(searchInput.value, categoryFilter.value);
});

categoryFilter.addEventListener("change", () => {
    renderRecipes(searchInput.value, categoryFilter.value);
});

// ===== MOBILE MENU TOGGLE =====
const menuToggle = document.getElementById("mobile-menu");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// ===== INITIAL RENDER =====
renderRecipes();
