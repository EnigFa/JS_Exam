import { getCategories, getFavoriteMealsByIds, getMealDetails, getMealsByCategory, getPopularMeals, getRandomMeal, searchMealsByName, } from "./api.js";
import { getFavorites, toggleFavorite } from "./favorites.js";
import { renderCategories, renderMealDetails, renderMeals, setMealsTitle, } from "./render.js";
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const randomMealButton = document.getElementById("randomMealButton");
const favoritesButton = document.getElementById("favoritesButton");
const homeLink = document.getElementById("homeLink");
let currentMeals = [];
let currentMode = "popular";
async function openMealDetails(mealId) {
    const meal = await getMealDetails(mealId);
    if (meal) {
        renderMealDetails(meal);
    }
}
async function clickFavoriteButton(mealId) {
    toggleFavorite(mealId);
    if (currentMode === "favorites") {
        await showFavoriteMeals();
    }
    else {
        renderMeals(currentMeals);
        addMealButtonsEvents();
    }
}
function addCategoryButtonsEvents() {
    const categoryButtons = document.querySelectorAll(".category-button");
    categoryButtons.forEach(function (button) {
        button.addEventListener("click", async function () {
            const categoryName = button.dataset.category;
            if (categoryName) {
                currentMode = "category";
                setMealsTitle("Категорія: " + categoryName);
                const meals = await getMealsByCategory(categoryName);
                await showMeals(meals);
            }
        });
    });
}
function addMealButtonsEvents() {
    const detailButtons = document.querySelectorAll(".details-button");
    const favoriteButtons = document.querySelectorAll(".favorite-button");
    detailButtons.forEach(function (button) {
        button.addEventListener("click", async function () {
            const mealId = button.dataset.id;
            if (mealId) {
                await openMealDetails(mealId);
            }
        });
    });
    favoriteButtons.forEach(function (button) {
        button.addEventListener("click", async function () {
            const mealId = button.dataset.id;
            if (mealId) {
                await clickFavoriteButton(mealId);
            }
        });
    });
}
async function showMeals(meals) {
    currentMeals = meals;
    renderMeals(meals);
    addMealButtonsEvents();
}
async function loadHomePage() {
    currentMode = "popular";
    setMealsTitle("Популярні страви");
    const meals = await getPopularMeals();
    await showMeals(meals);
}
async function loadCategoriesList() {
    const categories = await getCategories();
    renderCategories(categories);
    addCategoryButtonsEvents();
}
async function handleSearch(query) {
    currentMode = "search";
    setMealsTitle("Результати пошуку: " + query);
    const meals = await searchMealsByName(query);
    await showMeals(meals);
}
async function handleRandomMeal() {
    currentMode = "random";
    setMealsTitle("Випадкова страва");
    const meal = await getRandomMeal();
    if (meal) {
        await showMeals([meal]);
    }
    else {
        await showMeals([]);
    }
}
async function showFavoriteMeals() {
    currentMode = "favorites";
    setMealsTitle("Обрані рецепти");
    const favoriteIds = getFavorites();
    const meals = await getFavoriteMealsByIds(favoriteIds);
    await showMeals(meals);
}
if (searchForm) {
    searchForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        if (!searchInput) {
            return;
        }
        const value = searchInput.value.trim();
        if (value === "") {
            await loadHomePage();
            return;
        }
        await handleSearch(value);
    });
}
if (randomMealButton) {
    randomMealButton.addEventListener("click", async function () {
        await handleRandomMeal();
    });
}
if (favoritesButton) {
    favoritesButton.addEventListener("click", async function () {
        await showFavoriteMeals();
    });
}
if (homeLink) {
    homeLink.addEventListener("click", async function (event) {
        event.preventDefault();
        await loadHomePage();
    });
}
async function init() {
    await loadCategoriesList();
    await loadHomePage();
}
init();
