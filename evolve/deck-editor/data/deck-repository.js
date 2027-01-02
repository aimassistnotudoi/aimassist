import { supabase } from '../../supabase.js';

/**
 * @typedef {import("../state/deck-state.js").Deck} Deck
 */

/**
 * デッキをSupabaseに保存し、保存後のデッキIDを返す
 * @param {string} userId
 * @param {Deck} deckData
 * @returns {Promise<number | null>}
 */
export async function saveDeckToServer(userId, deckData) {
    const { id, name, cards } = deckData;
    if (!cards) {
        console.error('Deck data is missing cards:', deckData);
        throw new Error('Deck data is missing cards');
    }

    if (id !== null && id !== undefined) {
        // 既存デッキの更新
        const { data, error } = await supabase.rpc('update_deck', {
            target_user_id: userId,
            target_id: id,
            target_name: name,
            target_cards: cards,
        });
        if (error) {
            console.error('Error updating deck:', error);
            throw error;
        }
        if (data) return id; // 更新できればreturn
    }

    // 新規作成（idなしかidの該当がなしの場合）
    const { data, error } = await supabase.rpc('create_deck', {
        target_user_id: userId,
        target_name: name,
        target_cards: cards,
    });
    if (error) {
        console.error('Error inserting deck:', error);
        throw error;
    }
    return data ?? null;
}

/**
 * ユーザーのデッキ一覧をSupabaseから取得する
 * @param {string} userId
 * @returns {Promise<Deck[]>}
 */
export async function loadDecksFromServer(userId) {
    const { data, error } = await supabase.rpc('get_decks', {
        target_user_id: userId,
    });

    if (error) {
        console.error('Error fetching decks:', error);
        throw error;
    }

    return data ?? [];
}