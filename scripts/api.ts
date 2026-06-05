import type {
  CategoriesResponse,
  Category,
  FilterResponse,
  Meal,
  MealShort,
  SearchResponse,
} from "./types.js";

const API_URL = "https://www.themealdb.com/api/json/v1/1";

export async function getPopularMeals(): Promise<MealShort[]> {
  const response = await fetch(API_URL + "/search.php?s=");
  const data: SearchResponse = await response.json();

  if (!data.meals) {
    return [];
  }

  const meals = data.meals.slice(0, 9).map(function (meal) {
    return {
      idMeal: meal.idMeal,
      strMeal: meal.strMeal,
      strMealThumb: meal.strMealThumb,
    };
  });

  return meals;
}

export async function searchMealsByName(query: string): Promise<MealShort[]> {
  const response = await fetch(
    API_URL + "/search.php?s=" + encodeURIComponent(query),
  );
  const data: SearchResponse = await response.json();

  if (!data.meals) {
    return [];
  }

  const meals = data.meals.map(function (meal) {
    return {
      idMeal: meal.idMeal,
      strMeal: meal.strMeal,
      strMealThumb: meal.strMealThumb,
    };
  });

  return meals;
}

export async function getCategories(): Promise<Category[]> {
  const response = await fetch(API_URL + "/categories.php");
  const data: CategoriesResponse = await response.json();

  return data.categories;
}

export async function getMealsByCategory(
  category: string,
): Promise<MealShort[]> {
  const response = await fetch(
    API_URL + "/filter.php?c=" + encodeURIComponent(category),
  );
  const data: FilterResponse = await response.json();

  if (!data.meals) {
    return [];
  }

  return data.meals;
}

export async function getMealDetails(mealId: string): Promise<Meal | null> {
  const response = await fetch(API_URL + "/lookup.php?i=" + mealId);
  const data: SearchResponse = await response.json();

  if (!data.meals) {
    return null;
  }

  if (data.meals.length === 0) {
    return null;
  }

  return data.meals[0];
}

export async function getRandomMeal(): Promise<MealShort | null> {
  const response = await fetch(API_URL + "/random.php");
  const data: SearchResponse = await response.json();

  if (!data.meals) {
    return null;
  }

  if (data.meals.length === 0) {
    return null;
  }

  return {
    idMeal: data.meals[0].idMeal,
    strMeal: data.meals[0].strMeal,
    strMealThumb: data.meals[0].strMealThumb,
  };
}

export async function getFavoriteMealsByIds(
  ids: string[],
): Promise<MealShort[]> {
  const meals: MealShort[] = [];

  for (const id of ids) {
    const meal = await getMealDetails(id);

    if (meal) {
      meals.push({
        idMeal: meal.idMeal,
        strMeal: meal.strMeal,
        strMealThumb: meal.strMealThumb,
      });
    }
  }

  return meals;
}
