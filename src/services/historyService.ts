import { StorageService } from './storage';
import { CalculationHistoryItem } from '../types/calculator';

const HISTORY_KEY = 'calculix_calc_history';
const RECENT_KEY = 'calculix_recently_used';
const MAX_HISTORY = 30;
const MAX_RECENT = 12;

export const HistoryService = {
  getHistory(): CalculationHistoryItem[] {
    return StorageService.get<CalculationHistoryItem[]>(HISTORY_KEY, []);
  },

  addHistory(item: Omit<CalculationHistoryItem, 'id' | 'timestamp'>): void {
    const history = this.getHistory();
    const newItem: CalculationHistoryItem = {
      ...item,
      id: `${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      timestamp: Date.now(),
    };
    const updated = [newItem, ...history.filter(h => h.summary !== newItem.summary)].slice(0, MAX_HISTORY);
    StorageService.set(HISTORY_KEY, updated);
    window.dispatchEvent(new CustomEvent('calculix_history_updated'));
  },

  clearHistory(): void {
    StorageService.set(HISTORY_KEY, []);
    window.dispatchEvent(new CustomEvent('calculix_history_updated'));
  },

  deleteHistoryItem(id: string): void {
    const history = this.getHistory().filter(item => item.id !== id);
    StorageService.set(HISTORY_KEY, history);
    window.dispatchEvent(new CustomEvent('calculix_history_updated'));
  },

  getRecentlyUsed(): string[] {
    return StorageService.get<string[]>(RECENT_KEY, []);
  },

  addRecentlyUsed(calculatorId: string): void {
    const recents = this.getRecentlyUsed();
    const updated = [calculatorId, ...recents.filter(id => id !== calculatorId)].slice(0, MAX_RECENT);
    StorageService.set(RECENT_KEY, updated);
    window.dispatchEvent(new CustomEvent('calculix_recent_updated'));
  },

  clearRecentlyUsed(): void {
    StorageService.set(RECENT_KEY, []);
    window.dispatchEvent(new CustomEvent('calculix_recent_updated'));
  },
};
