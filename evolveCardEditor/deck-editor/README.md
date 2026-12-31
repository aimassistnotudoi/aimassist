# デッキ作成ページ (`deck-editor/`) 設計メモ

## ディレクトリ構成（3層構成）

```text
deck-editor/
├── index.html
├── main.js          # 初期化・各層の配線（イベントから state / data を繋ぐ）
├── style.css
│
├── ui/              # DOM描画・イベント登録のみ（データ取得やロジックは書かない）
│   ├── events.js
│   ├── card-view.js
│   ├── deck-view.js
│   ├── filter-view.js
│   └── deck-list-view.js
│
├── state/           # メモリ上の状態・更新処理・絞り込み/枚数制限ルール
│   ├── card-state.js
│   ├── deck-state.js
│   └── filter-state.js
│
└── data/            # 外部I/Oのみ（Supabase / JSON / localStorage）
    ├── card-repository.js
    ├── deck-repository.js
    ├── deck-storage.js
    └── deck-file.js