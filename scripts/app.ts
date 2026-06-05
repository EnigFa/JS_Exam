import {
  getCategories,
  getFavoriteMealsByIds,
  getMealDetails,
  getMealsByCategory,
  getPopularMeals,
  getRandomMeal,
  searchMealsByName,
} from "./api.js";

import { getFavorites, toggleFavorite } from "./favorites.js";

import {
  renderCategories,
  renderMealDetails,
  renderMeals,
  setMealsTitle,
} from "./render.js";

import type { MealShort } from "./types.js";

const searchForm = document.getElementById(
  "searchForm",
) as HTMLFormElement | null;
const searchInput = document.getElementById(
  "searchInput",
) as HTMLInputElement | null;
const randomMealButton = document.getElementById(
  "randomMealButton",
) as HTMLButtonElement | null;
const favoritesButton = document.getElementById(
  "favoritesButton",
) as HTMLButtonElement | null;
const homeLink = document.getElementById(
  "homeLink",
) as HTMLAnchorElement | null;

let currentMeals: MealShort[] = [];
let currentMode = "popular";

async function openMealDetails(mealId: string): Promise<void> {
  const meal = await getMealDetails(mealId);

  if (meal) {
    renderMealDetails(meal);
  }
}

async function clickFavoriteButton(mealId: string): Promise<void> {
  toggleFavorite(mealId);

  if (currentMode === "favorites") {
    await showFavoriteMeals();
  } else {
    renderMeals(currentMeals);
    addMealButtonsEvents();
  }
}

function addCategoryButtonsEvents(): void {
  const categoryButtons = document.querySelectorAll(".category-button");

  categoryButtons.forEach(function (button) {
    button.addEventListener("click", async function () {
      const categoryName = (button as HTMLButtonElement).dataset.category;

      if (categoryName) {
        currentMode = "category";
        setMealsTitle("Категорія: " + categoryName);

        const meals = await getMealsByCategory(categoryName);
        await showMeals(meals);
      }
    });
  });
}

function addMealButtonsEvents(): void {
  const detailButtons = document.querySelectorAll(".details-button");
  const favoriteButtons = document.querySelectorAll(".favorite-button");

  detailButtons.forEach(function (button) {
    button.addEventListener("click", async function () {
      const mealId = (button as HTMLButtonElement).dataset.id;

      if (mealId) {
        await openMealDetails(mealId);
      }
    });
  });

  favoriteButtons.forEach(function (button) {
    button.addEventListener("click", async function () {
      const mealId = (button as HTMLButtonElement).dataset.id;

      if (mealId) {
        await clickFavoriteButton(mealId);
      }
    });
  });
}

async function showMeals(meals: MealShort[]): Promise<void> {
  currentMeals = meals;
  renderMeals(meals);
  addMealButtonsEvents();
}

async function loadHomePage(): Promise<void> {
  currentMode = "popular";
  setMealsTitle("Популярні страви");

  const meals = await getPopularMeals();
  await showMeals(meals);
}

async function loadCategoriesList(): Promise<void> {
  const categories = await getCategories();

  renderCategories(categories);
  addCategoryButtonsEvents();
}

async function handleSearch(query: string): Promise<void> {
  currentMode = "search";
  setMealsTitle("Результати пошуку: " + query);

  const meals = await searchMealsByName(query);
  await showMeals(meals);
}

async function handleRandomMeal(): Promise<void> {
  currentMode = "random";
  setMealsTitle("Випадкова страва");

  const meal = await getRandomMeal();

  if (meal) {
    await showMeals([meal]);
  } else {
    await showMeals([]);
  }
}

async function showFavoriteMeals(): Promise<void> {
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

async function init(): Promise<void> {
  await loadCategoriesList();
  await loadHomePage();
}

init();
