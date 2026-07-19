# CLAUDE.md — zenhub

## 本番 URL

- **アプリ**: （未デプロイ、または要確認。前バージョンの記載はhermes-kanbanのURLの誤記だったため削除）
- **GitHub**: （要確認）

> **プロジェクト**: zenhub
> **作成日**: 2026-05-11
> **言語**: ja / TypeScript

---

## プロジェクト概要

React + Vite + Tailwind CSS で構築した、SNS投稿実績の記録・分析アプリ。
ニュース・スキル・アプリ・ダッシュボード・アフィリエイトの5種別、
X/Instagram/note/TikTokの4プラットフォームで投稿を記録し、
インプレッション・いいね・リポスト・クリック数を管理する。

```
src/
├── App.tsx              ← メインコンポーネント（投稿一覧・フィルタの状態管理）
├── types.ts             ← PostRecord / PostType / FilterState 型定義
├── data.ts              ← 初期サンプルデータ
├── index.css            ← Tailwind ディレクティブ
├── lib/
│   ├── storage.ts       ← localStorage 永続化（キー: zenhub-posts）
│   └── supabase.ts      ← Supabase クライアント（将来のバックエンド連携用、現状 App.tsx からは未使用）
└── components/
    ├── PostCard.tsx     ← 投稿カード表示
    ├── PostForm.tsx     ← 投稿追加/編集フォーム
    └── StatsBar.tsx     ← 統計バー
```

---

## 開発コマンド

```bash
npm run dev      # 開発サーバー起動（http://localhost:5173）
npm run build    # 本番ビルド
npm run preview  # ビルド結果をプレビュー
npm run lint     # ESLint 実行
npm run test     # Vitest 実行
```

---

## 状態管理方針

- グローバル状態は `App.tsx` の `useState` で管理
- `localStorage` キー: `zenhub-posts`
- Supabase連携は `lib/supabase.ts` に準備済みだが、現状 `App.tsx` からは呼ばれていない（未接続）

---

## コーディング規約

- コンポーネントは関数コンポーネント + TypeScript
- スタイルは Tailwind CSS のみ（インライン style は最小限）
- アイコンは `lucide-react` で統一
- 日本語 UI テキストはコンポーネント内にハードコード（i18n 不要）

---

## 依存関係の注意

- `package.json` に `@hello-pangea/dnd`・`@anthropic-ai/sdk`・`openai` が含まれるが、
  現状のソースコード（`src/`配下）からは未使用。将来機能追加時の先行インストールと
  見られるため、削除する前に用途を確認すること。

---

## 2026-07-18 時点の既知の課題

- モバイル・レスポンシブ対応がほぼ未実施（棚卸し調査でTailwindのsm:/md:/lg:使用が4件と少なめと判定）
- このファイルは以前 hermes-kanban（別プロジェクト、Kanbanダッシュボード）の内容が
  誤ってコピーされたまま放置されていたため、実態に合わせて全面的に書き直した
