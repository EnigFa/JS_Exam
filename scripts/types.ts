export type MealShort = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
};

export type Meal = {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strYoutube: string;
  [key: string]: string;
};

export type Category = {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
};

export type SearchResponse = {
  meals: Meal[] | null;
};

export type FilterResponse = {
  meals: MealShort[] | null;
};

export type CategoriesResponse = {
  categories: Category[];
};
