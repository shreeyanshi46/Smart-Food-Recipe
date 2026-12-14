// ============================================
// SMART FOOD RECIPE WEBSITE
// COMPLETE JAVASCRIPT
// ============================================


// 1. RECIPE DATABASE

const recipes = [

    {
        id: 1,
        name: "Paneer Tikka",
        category: "Snacks",
        prepTime: 15,
        time: 20,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600",
        ingredients: [
            "250g paneer",
            "1/2 cup curd",
            "1 onion",
            "1 capsicum",
            "1 tsp ginger garlic paste",
            "1 tsp red chilli powder",
            "1/2 tsp turmeric",
            "1 tsp garam masala",
            "1 tsp lemon juice",
            "2 tbsp oil",
            "Salt"
        ],
        steps: [
            "Cut paneer into cubes.",
            "Cut onion and capsicum into square pieces.",
            "Mix curd with ginger garlic paste.",
            "Add all spices, lemon juice and salt.",
            "Mix paneer and vegetables with the marinade.",
            "Rest for 15 minutes.",
            "Heat oil in a pan.",
            "Cook paneer until golden brown.",
            "Serve hot with green chutney."
        ]
    },

    {
        id: 2,
        name: "Veg Pasta",
        category: "Dinner",
        prepTime: 10,
        time: 20,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
        ingredients: [
            "1 cup pasta",
            "1 onion",
            "1 tomato",
            "1/2 capsicum",
            "2 tbsp tomato sauce",
            "1 tsp chilli flakes",
            "Black pepper",
            "Oregano",
            "2 tbsp oil",
            "Salt"
        ],
        steps: [
            "Boil water and add salt.",
            "Add pasta and cook until soft.",
            "Drain the water.",
            "Heat oil in a pan.",
            "Add chopped onion, tomato and capsicum.",
            "Cook vegetables for 3 minutes.",
            "Add tomato sauce and spices.",
            "Add boiled pasta and mix.",
            "Cook for 2 minutes and serve."
        ]
    },

    {
        id: 3,
        name: "Masala Dosa",
        category: "Breakfast",
        prepTime: 15,
        time: 20,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600",
        ingredients: [
            "2 cups dosa batter",
            "3 potatoes",
            "1 onion",
            "Mustard seeds",
            "1 green chilli",
            "Curry leaves",
            "Turmeric",
            "Oil",
            "Salt"
        ],
        steps: [
            "Boil potatoes and peel them.",
            "Mash the potatoes.",
            "Heat oil and add mustard seeds.",
            "Add curry leaves, chilli and onion.",
            "Cook until onion becomes soft.",
            "Add turmeric, salt and potatoes.",
            "Cook for 3 minutes.",
            "Spread dosa batter on a hot tawa.",
            "Add potato masala.",
            "Fold and serve with chutney."
        ]
    },

    {
        id: 4,
        name: "Fresh Salad",
        category: "Lunch",
        prepTime: 10,
        time: 0,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
        ingredients: [
            "1 cucumber",
            "1 tomato",
            "1 onion",
            "1 carrot",
            "1/2 lemon",
            "Black pepper",
            "Roasted cumin powder",
            "Fresh coriander",
            "Salt"
        ],
        steps: [
            "Wash all vegetables.",
            "Peel carrot and cucumber if needed.",
            "Chop cucumber, tomato and onion.",
            "Grate the carrot.",
            "Put vegetables in a bowl.",
            "Add lemon juice and spices.",
            "Add salt and mix.",
            "Garnish with coriander and serve."
        ]
    },

    {
        id: 5,
        name: "Aloo Paratha",
        category: "Breakfast",
        prepTime: 20,
        time: 15,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1788538397295-41114c76044d?auto=format&fit=crop&w=600&q=80",
        ingredients: [
            "2 cups wheat flour",
            "3 boiled potatoes",
            "1 onion",
            "1 green chilli",
            "Red chilli powder",
            "Garam masala",
            "Cumin powder",
            "Fresh coriander",
            "Salt",
            "Ghee"
        ],
        steps: [
            "Take wheat flour and salt in a bowl.",
            "Add water gradually and knead a soft dough.",
            "Mash boiled potatoes.",
            "Add onion, chilli and coriander.",
            "Add spices and salt.",
            "Mix the stuffing.",
            "Make small dough balls.",
            "Roll each ball slightly.",
            "Fill with potato stuffing and seal.",
            "Roll gently into a round paratha.",
            "Cook with ghee until golden brown.",
            "Serve with curd or pickle."
        ]
    },

    {
        id: 6,
        name: "Chana Masala",
        category: "Lunch",
        prepTime: 15,
        time: 40,
        rating: 4.8,
        image: "images/chana-masala.jpg.jpeg",
        ingredients: [
            "1 cup dried chickpeas",
            "2 tomatoes",
            "2 onions",
            "Ginger garlic paste",
            "1 green chilli",
            "Turmeric",
            "Red chilli powder",
            "Coriander powder",
            "Garam masala",
            "Cumin seeds",
            "Oil",
            "Fresh coriander",
            "Salt"
        ],
        steps: [
            "Wash chickpeas and soak overnight.",
            "Cook chickpeas until soft.",
            "Heat oil and add cumin seeds.",
            "Add chopped onions and cook until golden.",
            "Add ginger garlic paste and green chilli.",
            "Add chopped tomatoes and spices.",
            "Cook until oil separates.",
            "Add boiled chickpeas.",
            "Add water to adjust gravy.",
            "Cover and simmer for 10 to 15 minutes.",
            "Add garam masala and coriander.",
            "Serve with rice or roti."
        ]
    },

    {
        id: 7,
        name: "Fruit Yogurt Bowl",
        category: "Breakfast",
        prepTime: 8,
        time: 0,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600",
        ingredients: [
            "1 cup thick curd",
            "1 banana",
            "1 apple",
            "1/2 cup strawberries",
            "1 tbsp honey",
            "2 tbsp almonds",
            "1 tbsp chia seeds"
        ],
        steps: [
            "Take curd in a bowl.",
            "Whisk until creamy.",
            "Wash and chop fruits.",
            "Add curd to a serving bowl.",
            "Arrange fruits on top.",
            "Add honey.",
            "Sprinkle almonds and chia seeds.",
            "Serve chilled."
        ]
    },

    {
        id: 8,
        name: "Veg Fried Rice",
        category: "Dinner",
        prepTime: 10,
        time: 20,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600",
        ingredients: [
            "2 cups cooked rice",
            "1/2 cup carrots",
            "1/2 cup capsicum",
            "1/2 cup cabbage",
            "1 onion",
            "1 tsp garlic",
            "1 tbsp soy sauce",
            "Black pepper",
            "2 tbsp oil",
            "Salt"
        ],
        steps: [
            "Cook rice and let it cool.",
            "Wash and chop vegetables.",
            "Heat oil in a pan.",
            "Add garlic and onion.",
            "Add carrots, capsicum and cabbage.",
            "Stir fry for 3 to 4 minutes.",
            "Add soy sauce, pepper and salt.",
            "Add cooked rice.",
            "Mix everything gently.",
            "Cook for another 2 minutes and serve."
        ]
    }

];


// 2. SELECT HTML ELEMENTS

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");

const recipeContainer = document.getElementById("recipeContainer");
const favoriteContainer = document.getElementById("favoriteContainer");
const noResults = document.getElementById("noResults");


// 3. LOAD FAVOURITES

let favorites = [];

try {
    const savedFavorites = JSON.parse(
        localStorage.getItem("favorites") || "[]"
    );

    if (Array.isArray(savedFavorites)) {
        favorites = savedFavorites
            .map(Number)
            .filter(Number.isFinite);
    }

} catch (error) {
    favorites = [];
}


// 4. SAVE FAVOURITES

function saveFavorites() {

    try {
        localStorage.setItem(
            "favorites",
            JSON.stringify(favorites)
        );
    } catch (error) {
        console.error("Could not save favourites:", error);
    }

}


// 5. CREATE RECIPE CARD

function createRecipeCard(recipe, isFavoriteSection = false) {

    const card = document.createElement("article");

    card.className = "recipe-card";

    const isFavorite = favorites.includes(recipe.id);

    card.innerHTML = `

        <img
            src="${recipe.image}"
            alt="${recipe.name}"
            class="recipe-image"
            loading="lazy"
        >

        <div class="recipe-info">

            <h3>${recipe.name}</h3>

            <p>🍽️ Category: ${recipe.category}</p>

            <p>⏱️ Preparation: ${recipe.prepTime} minutes</p>

            <p>🔥 Cooking: ${recipe.time} minutes</p>

            <p>⭐ Rating: ${recipe.rating}</p>

            <div class="card-buttons">

                <button class="view-btn">
                    View Recipe
                </button>

                <button class="favorite">
                    ${isFavorite ? "♥ Saved" : "♡ Favourite"}
                </button>

            </div>

        </div>

    `;

    // Hide broken images without breaking card layout

    const image = card.querySelector(".recipe-image");

    image.addEventListener("error", function () {
        this.style.display = "none";
    });

    // View recipe

    card.querySelector(".view-btn")
        .addEventListener("click", function () {
            showDetails(recipe.id);
        });

    // Add or remove favourite

    card.querySelector(".favorite")
        .addEventListener("click", function () {
            toggleFavorite(recipe.id);
        });

    return card;

}


// 6. DISPLAY ALL RECIPES

function displayRecipes(recipeList) {

    recipeContainer.innerHTML = "";

    if (recipeList.length === 0) {

        noResults.style.display = "block";

        return;
    }

    noResults.style.display = "none";

    recipeList.forEach(recipe => {

        const card = createRecipeCard(recipe);

        recipeContainer.appendChild(card);

    });

}


// 7. DISPLAY FAVOURITE RECIPES

function displayFavorites() {

    favoriteContainer.innerHTML = "";

    const favoriteRecipes = recipes.filter(recipe =>
        favorites.includes(recipe.id)
    );

    if (favoriteRecipes.length === 0) {

        favoriteContainer.innerHTML = `
            <p class="empty-favorites">
                ❤️ No favourite recipes yet.
                Click the Favourite button on any recipe
                to save it here!
            </p>
        `;

        return;
    }

    favoriteRecipes.forEach(recipe => {

        const card = createRecipeCard(recipe, true);

        favoriteContainer.appendChild(card);

    });

}


// 8. ADD OR REMOVE FAVOURITES

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites = favorites.filter(item => item !== id);

    } else {

        favorites.push(id);

    }

    saveFavorites();

    // Refresh both sections

    filterRecipes();

    displayFavorites();

}


// 9. SHOW COMPLETE RECIPE DETAILS

function showDetails(id) {

    const recipe = recipes.find(item => item.id === Number(id));

    if (!recipe) return;

    let modal = document.getElementById("recipeModal");

    // Create popup if it does not exist

    if (!modal) {

        modal = document.createElement("div");

        modal.id = "recipeModal";

        modal.className = "recipe-modal";

        modal.innerHTML = `

            <div class="recipe-modal-content">

                <button
                    class="modal-close"
                    id="closeRecipeModal"
                    aria-label="Close recipe"
                >
                    ×
                </button>

                <div id="recipeDetails"></div>

            </div>

        `;

        document.body.appendChild(modal);

        document.getElementById("closeRecipeModal")
            .addEventListener("click", closeRecipeModal);

        modal.addEventListener("click", function(event) {

            if (event.target === modal) {
                closeRecipeModal();
            }

        });

    }

    const details = document.getElementById("recipeDetails");

    details.innerHTML = `

        <h2>${recipe.name}</h2>

        <img
            src="${recipe.image}"
            alt="${recipe.name}"
            class="modal-recipe-image"
        >

        <p><b>Category:</b> ${recipe.category}</p>

        <p><b>Preparation Time:</b> ${recipe.prepTime} minutes</p>

        <p><b>Cooking Time:</b> ${recipe.time} minutes</p>

        <p><b>Rating:</b> ⭐ ${recipe.rating}</p>

        <h3>🥗 Ingredients</h3>

        <ul>
            ${recipe.ingredients.map(item =>
                `<li>${item}</li>`
            ).join("")}
        </ul>

        <h3>👩‍🍳 Complete Preparation Steps</h3>

        <ol>
            ${recipe.steps.map(step =>
                `<li>${step}</li>`
            ).join("")}
        </ol>

    `;

    const modalImage = details.querySelector("img");

    modalImage.addEventListener("error", function() {
        this.style.display = "none";
    });

    modal.classList.add("show");

    document.body.style.overflow = "hidden";

}


// 10. CLOSE RECIPE POPUP

function closeRecipeModal() {

    const modal = document.getElementById("recipeModal");

    if (modal) {
        modal.classList.remove("show");
    }

    document.body.style.overflow = "";

}


// 11. SEARCH, FILTER AND SORT

function filterRecipes() {

    let filteredRecipes = [...recipes];

    // SEARCH

    const searchText = searchInput.value
        .toLowerCase()
        .trim();

    if (searchText) {

        filteredRecipes = filteredRecipes.filter(recipe => {

            const nameMatch = recipe.name
                .toLowerCase()
                .includes(searchText);

            const categoryMatch = recipe.category
                .toLowerCase()
                .includes(searchText);

            const ingredientMatch = recipe.ingredients.some(item =>
                item.toLowerCase().includes(searchText)
            );

            return nameMatch || categoryMatch || ingredientMatch;

        });

    }

    // CATEGORY FILTER

    const selectedCategory = categoryFilter.value;

    if (selectedCategory !== "all") {

        filteredRecipes = filteredRecipes.filter(recipe =>
            recipe.category === selectedCategory
        );

    }

    // SORT RECIPES

    const sortValue = sortFilter.value;

    if (sortValue === "low-high") {

        filteredRecipes.sort((a, b) =>
            (a.prepTime + a.time) - (b.prepTime + b.time)
        );

    }

    else if (sortValue === "high-low") {

        filteredRecipes.sort((a, b) =>
            (b.prepTime + b.time) - (a.prepTime + a.time)
        );

    }

    else if (sortValue === "rating") {

        filteredRecipes.sort((a, b) =>
            b.rating - a.rating
        );

    }

    displayRecipes(filteredRecipes);

}


// 12. EVENT LISTENERS

searchInput.addEventListener("input", filterRecipes);

categoryFilter.addEventListener("change", filterRecipes);

sortFilter.addEventListener("change", filterRecipes);


// 13. ESCAPE KEY CLOSES POPUP

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeRecipeModal();
    }

});


// 14. INITIALIZE WEBSITE

function initializeWebsite() {

    console.log("Smart Food Recipe Website Loaded!");

    console.log("Total Recipes:", recipes.length);

    // IMPORTANT:
    // Display recipes immediately when website opens.

    displayRecipes(recipes);

    // Display saved favourites

    displayFavorites();

}


// 15. START WEBSITE

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeWebsite
    );

} else {

    initializeWebsite();

}
