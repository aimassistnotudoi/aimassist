/**
 * @typedef {import("../state/deck-state.js").Deck} Deck
 * @typedef {import("../state/filter-state.js").FilterConditions} FilterConditions
 */

const CURRENT_DECK_KEY = 'currentDeck';
const FILTER_CONDITIONS_KEY = 'filterConditions';

/**
 * localStorageから編集中のデッキを読み込む
 * @returns {Partial<Deck> | null}
 */
export function loadDeckFromLocal() {
    try {
        const savedDeck = localStorage.getItem(CURRENT_DECK_KEY);
        return savedDeck ? JSON.parse(savedDeck) : null;
    } catch (error) {
        console.error('Error loading deck from localStorage:', error);
        throw error;
    }
}

/**
 * 編集中のデッキをlocalStorageに保存する
 * @param {Deck} deckData
 */
export function saveDeckToLocal(deckData) {
    try {
        localStorage.setItem(CURRENT_DECK_KEY, JSON.stringify(deckData));
    } catch (error) {
        console.error('Error saving deck to localStorage:', error);
        throw error;
    }
}

/**
 * localStorageから検索フィルターを読み込む
 * @returns {Partial<FilterConditions> | null}
 */
export function loadFilterConditionsFromLocal() {
    try {
        const saved = localStorage.getItem(FILTER_CONDITIONS_KEY);
        return saved ? JSON.parse(saved) : null;
    } catch (error) {
        console.error('Error loading filter conditions from localStorage:', error);
        throw error;
    }
}

/**
 * 現在の検索フィルターをlocalStorageに保存する
 * @param {FilterConditions} filter
 */
export function saveFilterConditionsToLocal(filter) {
    try {
        localStorage.setItem(FILTER_CONDITIONS_KEY, JSON.stringify(filter));
    } catch (error) {
        console.error('Error saving filter conditions to localStorage:', error);
        throw error;
    }
}