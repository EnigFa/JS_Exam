import type { Category, Meal, MealShort } from "./types.js";
import { isFavorite } from "./favorites.js";

declare var bootstrap: any;

const categoriesContainer = document.getElementById(
  "categoriesContainer",
) as HTMLDivElement | null;
const mealsContainer = document.getElementById(
  "mealsContainer",
) as HTMLDivElement | null;
const mealsTitle = document.getElementById(
  "mealsTitle",
) as HTMLHeadingElement | null;

const modalMealTitle = document.getElementById(
  "modalMealTitle",
) as HTMLHeadingElement | null;
const modalMealImage = document.getElementById(
  "modalMealImage",
) as HTMLImageElement | null;
const modalIngredients = document.getElementById(
  "modalIngredients",
) as HTMLUListElement | null;
const modalInstructions = document.getElementById(
  "modalInstructions",
) as HTMLParagraphElement | null;

const mealModalElement = document.getElementById(
  "mealModal",
) as HTMLElement | null;

let mealModal: any = null;

if (mealModalElement) {
  mealModal = new bootstrap.Modal(mealModalElement);
}

export function setMealsTitle(title: string): void {
  if (mealsTitle) {
    mealsTitle.textContent = title;
  }
}

export function getIngredientsList(meal: Meal): string[] {
  const ingredients: string[] = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = meal["strIngredient" + i];
    const measure = meal["strMeasure" + i];

    if (ingredient && ingredient.trim() !== "") {
      const text =
        ingredient + (measure && measure.trim() !== "" ? " - " + measure : "");
      ingredients.push(text);
    }
  }

  return ingredients;
}

export function renderCategories(categories: Category[]): void {
  if (!categoriesContainer) {
    return;
  }

  categoriesContainer.innerHTML = "";

  categories.forEach(function (category) {
    const col = document.createElement("div");
    col.className = "col-md-3";

    col.innerHTML = `
      <button class="btn btn-outline-primary w-100 category-button" data-category="${category.strCategory}" type="button">
        ${category.strCategory}
      </button>
    `;

    categoriesContainer.appendChild(col);
  });
}

export function renderMeals(meals: MealShort[]): void {
  if (!mealsContainer) {
    return;
  }

  mealsContainer.innerHTML = "";

  if (meals.length === 0) {
    mealsContainer.innerHTML = `
      <div class="col-12">
        <div class="alert alert-warning">Нічого не знайдено.</div>
      </div>
    `;
    return;
  }

  meals.forEach(function (meal) {
    const col = document.createElement("div");
    col.className = "col-md-4";

    col.innerHTML = `
      <div class="card meal-card h-100 shadow-sm">
        <img
          src="${meal.strMealThumb}"
          class="card-img-top"
          alt="${meal.strMeal}"
        />

        <div class="card-body">
          <h5 class="card-title">${meal.strMeal}</h5>

          <div class="buttons-block">
            <button
              class="btn btn-primary details-button"
              data-id="${meal.idMeal}"
              type="button"
            >
              Детальніше
            </button>

            <button
              class="btn ${isFavorite(meal.idMeal) ? "btn-danger" : "btn-outline-danger"} favorite-button"
              data-id="${meal.idMeal}"
              type="button"
            >
              ${isFavorite(meal.idMeal) ? "В обраних" : "В обране"}
            </button>
          </div>
        </div>
      </div>
    `;

    mealsContainer.appendChild(col);
  });
}

export function renderMealDetails(meal: Meal): void {
  const ingredients = getIngredientsList(meal);

  if (modalMealTitle) {
    modalMealTitle.textContent = meal.strMeal;
  }

  if (modalMealImage) {
    modalMealImage.src = meal.strMealThumb;
    modalMealImage.alt = meal.strMeal;
  }

  if (modalInstructions) {
    modalInstructions.textContent = meal.strInstructions;
  }

  if (modalIngredients) {
    modalIngredients.innerHTML = "";

    ingredients.forEach(function (ingredient) {
      const li = document.createElement("li");
      li.textContent = ingredient;
      modalIngredients.appendChild(li);
    });
  }

  if (mealModal) {
    mealModal.show();
  }
}
