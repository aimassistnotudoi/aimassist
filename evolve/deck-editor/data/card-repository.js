/**
 * @typedef {import("../state/card-state.js").Card} Card
 */

/**
 * カードマスタJSONを並列で読み込む
 * @returns {Promise<{ allCards: Card[], uniqueCards: Card[] }>}
 */
export async function loadCardsJson() {
    try {
        const [allRes, uniqueRes] = await Promise.all([
            fetch('../../public/cards.json'),
            fetch('../../public/unique_cards.json'),
        ]);
        const [allCards, uniqueCards] = await Promise.all([
            allRes.json(),
            uniqueRes.json(),
        ]);

        return {
            allCards: allCards["cards"],
            uniqueCards: uniqueCards["cards"],
        };
    } catch (error) {
        console.error('Error loading card JSON:', error);
        throw error;
    }
}

/**
 * カードのプロパティ情報（種族一覧など）を読み込む
 * @returns {Promise<Record<string, any>>}
 */
export async function loadCardPropertiesJson() {
    try {
        const propRes = await fetch('../../public/card_properties.json');
        return await propRes.json();
    } catch (error) {
        console.error('Error loading card properties:', error);
        throw error;
    }
}