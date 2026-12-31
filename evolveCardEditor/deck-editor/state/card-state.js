/**
 * @typedef {string} CardID
 *
 * @typedef {Object} RelatedCard
 * @property {string} name 関連カード名
 * @property {string} image 関連カード画像URL
 *
 * @typedef {Object} Card
 * @property {CardID} card_id カードID
 * @property {string} name カード名
 * @property {string} img カード画像URL
 * @property {string} clan クラス
 * @property {string} type 種類
 * @property {string} tribe タイプ（種族）
 * @property {string} rarity レアリティ
 * @property {string} product 収録弾・商品
 * @property {string} cost コスト（例: "コスト-", "コスト3"）
 * @property {string} atk 攻撃力（例: "攻撃力4"）
 * @property {string} life 体力（例: "体力4"）
 * @property {string} ability 能力テキスト
 * @property {string} illustrator イラストレーター
 * @property {RelatedCard[]} related 関連カード一覧
 */

/**
 * すべてのカード
 * @type {Card[]}
 */
let allCards

/**
 * 同名カードを除く
 * @type {Card[]}
 */
let uniqueCards

/**
 * CardIDからCardを引く辞書
 * @type {Record<CardID, Card>}
 */
let cardDict

/**
 * @param {Card[]} all
 * @param {Card[]} unique
 */
export function initCard(all, unique) {
    allCards = structuredClone(all);
    uniqueCards = structuredClone(unique);
    cardDict = {};
    allCards.forEach(card => {
        cardDict[card.card_id] = card;
    });
}

/** @returns {Card[]} */
export function getAllCards() { return allCards; }

/** @returns {Card[]} */
export function getUniqueCards() { return uniqueCards; }

/**
 * CardIDからカードを1枚取得する
 * @param {CardID} cardId
 * @returns {Card | undefined}
 */
export function getCardById(cardId) { return cardDict[cardId]; }