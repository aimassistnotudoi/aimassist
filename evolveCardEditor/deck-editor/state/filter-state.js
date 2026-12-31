/**
 * @typedef {import("./card-state.js").Card} Card
 *
 * @typedef {Object} FilterConditions
 * @property {string} name カード名
 * @property {string[]} cost コスト一覧
 * @property {string} tribe1 種族1（" " なら未選択）
 * @property {string} tribe2 種族2（" " なら未選択）
 * @property {"or" | "and"} tribeOp 種族の検索条件
 * @property {string[]} type1 タイプ1（フォロワー等）
 * @property {string[]} type2 タイプ2（通常・エボルヴ等）
 * @property {string[]} rarity レアリティ一覧
 * @property {string[]} clan クラス一覧
 * @property {string} ability 能力テキスト（スペース区切り）
 */

/** @type {FilterConditions} */
const initialConditions = {
    name: "",
    cost: [],
    tribe1: " ",
    tribe2: " ",
    tribeOp: "or",
    type1: [],
    type2: [],
    rarity: [],
    clan: [],
    ability: "",
};

/** @type {FilterConditions} */
let filterConditions

/** @param {FilterConditions | null} conditions */
export function initFilter(conditions){
    filterConditions = conditions ? structuredClone(conditions) : structuredClone(initialConditions)
}

/** @returns {FilterConditions} */
export function getFilterConditions() { return structuredClone(filterConditions)}

// ==========================================
// 条件上書き
// ==========================================

/** @param {string} name */
export function setConditionsName(name) { filterConditions.name = name; }
/** @param {string[]} cost */
export function setConditionsCost(cost) { filterConditions.cost = cost; }
/** @param {"or" | "and"} op */
export function setConditionsTribeOp(op) { filterConditions.tribeOp = op; }
/** @param {string} tribe */
export function setConditionsTribe1(tribe) { filterConditions.tribe1 = tribe; }
/** @param {string} tribe */
export function setConditionsTribe2(tribe) { filterConditions.tribe2 = tribe; }
/** @param {string} ability */
export function setConditionsAbility(ability) { filterConditions.ability = ability; }

// ==========================================
// 条件追加・削除
// ==========================================
/** @param {string} clan */
export function addConditionsClan(clan) { addConditionToList("clan", clan); }
/** @param {string} clan */
export function removeConditionsClan(clan) { removeConditionFromList("clan", clan); }

/** @param {string} type */
export function addConditionsType1(type) { addConditionToList("type1", type); }
/** @param {string} type */
export function removeConditionsType1(type) { removeConditionFromList("type1", type); }

/** @param {string} type */
export function addConditionsType2(type) { addConditionToList("type2", type); }
/** @param {string} type */
export function removeConditionsType2(type) { removeConditionFromList("type2", type); }

/** @param {string} rarity */
export function addConditionsRarity(rarity) { addConditionToList("rarity", rarity); }
/** @param {string} rarity */
export function removeConditionsRarity(rarity) { removeConditionFromList("rarity", rarity); }

/**
 * 指定した配列条件に値を追加する（重複は防ぐ）
 * @param {"clan" | "type1" | "type2" | "rarity"} key
 * @param {string} value
 */
function addConditionToList(key, value) {
    if (!filterConditions[key].includes(value)) {
        filterConditions[key].push(value);
    }
}

/**
 * 指定した配列条件から値を削除する
 * @param {"clan" | "type1" | "type2" | "rarity"} key
 * @param {string} value
 */
function removeConditionFromList(key, value) {
    filterConditions[key] = filterConditions[key].filter(v => v !== value);
}

// ==========================================
// 条件検索
// ==========================================
/**
 * 条件に一致するカードを絞り込んで返す
 * @param {Card[]} cards
 * @param {FilterConditions} conditions
 * @returns {Card[]}
 */
export function getFilteredCards(cards, conditions) {
    const trimmedAbility = conditions.ability.trim();
    const abilities = trimmedAbility ? trimmedAbility.split(/\s+/) : [];

    return cards.filter(card => {
        // 1. タイプ検索
        if (conditions.type1.length > 0 && !conditions.type1.some(t => card.type.includes(t))) {
            return false;
        }
        if (conditions.type2.length > 0) {
            const matchesType2 = conditions.type2.some(t => {
                if (t === "通常") {
                    return !card.type.includes("エボルヴ")
                        && !card.type.includes("アドバンス")
                        && !card.type.includes("トークン");
                }
                return card.type.includes(t);
            });
            if (!matchesType2) return false;
        }

        // 2. 種族検索
        const tribes = card.tribe.split("・");
        const selectedTribes = [conditions.tribe1, conditions.tribe2].filter(t => t !== " ");
        if (selectedTribes.length > 0) {
            const matchesTribe = conditions.tribeOp === "or"
                ? selectedTribes.some(t => tribes.includes(t))
                : selectedTribes.every(t => tribes.includes(t));
            if (!matchesTribe) return false;
        }

        // 3. その他の条件
        return (!conditions.name || card.name.includes(conditions.name))
            && (conditions.cost.length === 0 || conditions.cost.includes(card.cost))
            && (conditions.rarity.length === 0 || conditions.rarity.includes(card.rarity))
            && (conditions.clan.length === 0 || conditions.clan.includes(card.clan))
            && (abilities.length === 0 || abilities.every(ab => card.ability.includes(ab)));
    });
}