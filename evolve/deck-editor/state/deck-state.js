/**
 * @typedef {import("./card-state.js").CardID} CardID
 *
 * @typedef {Object} Deck
 * @property {number | null} id デッキID（未保存ならnull）
 * @property {string} name デッキ名
 * @property {Record<CardID, number>} cards カード情報
 */

/** @type {Deck} */
const initialDeck = {
    id: null,
    name: "",
    cards: {},
}

/**
 * 編集するデッキ
 * @type {Deck}
 */
let currentDeck

/** @param {Deck | null} deck */
export function initDeck(deck) {
    currentDeck = deck ? structuredClone(deck) : structuredClone(initialDeck);
}

/**
 * 現在のデッキを取得する
 * @returns {Deck}
 */
export function getCurrentDeck() {
    return currentDeck;
}
/**
 * 現在のデッキのカードを取得する
 * @returns {Record<CardID, number>}
 */
export function getCurrentDeckCards() {
    return currentDeck.cards;
}

/**
 * currentDeckにカードを1枚追加する
 * @param {CardID} cardId
 */
export function addCardToDeck(cardId) {
    const count = currentDeck.cards[cardId] ?? 0;
    if (count < 3) {
        currentDeck.cards[cardId] = count + 1;
    } else {
        currentDeck.cards[cardId] = 3; // 3枚上限
    }
}

/**
 * currentDeckからカードを1枚削除する
 * @param {CardID} cardId
 */
export function removeCardFromDeck(cardId) {
    const count = currentDeck.cards[cardId];
    if (!count) return;

    if (count <= 1) {
        delete currentDeck.cards[cardId];
    } else {
        currentDeck.cards[cardId] = count - 1;
    }
}