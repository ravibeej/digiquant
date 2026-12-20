import { StorageService } from './storage';

const FAVORITES_KEY = 'calculix_favorites';

export const FavoritesService = {
  getFavorites(): string[] {
    return StorageService.get<string[]>(FAVORITES_KEY, ['emi-calculator', 'sip-calculator', 'percentage-calculator', 'bmi-calculator']);
  },

  isFavorite(calculatorId: string): boolean {
    const favs = this.getFavorites();
    return favs.includes(calculatorId);
  },

  toggleFavorite(calculatorId: string): boolean {
    const favs = this.getFavorites();
    let updated: string[];
    let isNowFav: boolean;

    if (favs.includes(calculatorId)) {
      updated = favs.filter(id => id !== calculatorId);
      isNowFav = false;
    } else {
      updated = [...favs, calculatorId];
      isNowFav = true;
    }

    StorageService.set(FAVORITES_KEY, updated);
    window.dispatchEvent(new CustomEvent('calculix_favorites_updated'));
    return isNowFav;
  },

  clearFavorites(): void {
    StorageService.set(FAVORITES_KEY, []);
    window.dispatchEvent(new CustomEvent('calculix_favorites_updated'));
  },
};
