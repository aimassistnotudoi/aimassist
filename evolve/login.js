import { supabase } from "./supabase.js";

/**
 * @typedef {Object} LoginData
 * @property {string | null} savedUserId
 * @property {string | null} savedUserName
 * @property {boolean} isSignedIn
 */

/**
 * localStorageのuserIdからログイン状態を検証して返す
 * @returns {Promise<LoginData>}
 */
export async function getLoginData() {
    let savedUserId = localStorage.getItem("userId");
    let savedUserName = null;
    let isSignedIn = false;

    if (savedUserId) {
        const { data, error } = await supabase.rpc(
            "get_user_name",
            {
                target_user_id: savedUserId
            }
        );

        if (error) {
            console.error("Failed to fetch user name:", error);
            throw error; // localStorageのuserIdは消さずにエラーを投げる
        }

        if (data) {
            savedUserName = data;
            isSignedIn = true;
        } else {
            // サーバーにユーザーが存在しない場合のみ削除
            localStorage.removeItem("userId");
            savedUserId = null;
        }
    }

    return {
        savedUserId,
        savedUserName,
        isSignedIn
    };
}
