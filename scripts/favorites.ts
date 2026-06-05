const FAVORITES_KEY = "favoriteMeals";

export function getFavorites(): string[] {
  const favorites = localStorage.getItem(FAVORITES_KEY);

  if (!favorites) {
    return [];
  }

  return JSON.parse(favorites);
}

export function saveFavorites(favorites: string[]): void {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

export function isFavorite(mealId: string): boolean {
  const favorites = getFavorites();
  return favorites.indexOf(mealId) !== -1;
}

export function toggleFavorite(mealId: string): void {
  const favorites = getFavorites();

  if (favorites.indexOf(mealId) !== -1) {
    const newFavorites = favorites.filter(function (id) {
      return id !== mealId;
    });

    saveFavorites(newFavorites);
  } else {
    favorites.push(mealId);
    saveFavorites(favorites);
  }
}
