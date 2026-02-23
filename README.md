# OpsHub ヘルプセンター — 公開用ドキュメント

[![Built with Starlight](https://astro.badg.es/v2/built-with-starlight/tiny.svg)](https://starlight.astro.build)

OpsHub（業務統合SaaS）の **エンドユーザー向けヘルプセンター** です。
Astro + Starlight で構築されています。

## 📖 ドキュメント構成

```
src/content/docs/
├── index.mdx                    # トップ（プロダクト概要）
├── getting-started/
│   ├── index.md                 # OpsHub とは
│   ├── quick-start.mdx          # クイックスタート
│   └── roles.md                 # ロールと権限
├── guides/
│   ├── workflows/               # ワークフロー（申請/承認）
│   │   ├── index.md             # 概要
│   │   ├── create-request.mdx   # 申請作成
│   │   └── approve-reject.mdx   # 承認・差戻し
│   ├── projects/                # プロジェクト管理
│   │   ├── index.md             # 概要
│   │   ├── create-project.mdx   # PJ作成・設定
│   │   └── task-management.mdx  # タスク管理（カンバン）
│   ├── timesheet/               # 工数管理
│   │   ├── index.md             # 概要
│   │   ├── time-entry.mdx       # 工数入力
│   │   └── reports.md           # 集計・レポート
│   ├── tenant-management.md     # テナント管理
│   └── user-management.mdx      # ユーザー管理・招待
├── admin/
│   ├── tenant-settings.mdx      # テナント設定（管理者）
│   └── audit-logs.mdx           # 監査ログ（管理者）
└── faq/
    └── index.md                 # よくある質問
```

**全17ページ** — 内部設計ドキュメント（`docs/`）の仕様に準拠。

## 🔗 関連リポジトリ

| リポジトリ | 用途 |
|---|---|
| [opsHub-doc](https://github.com/garchomp-game/opsHub-doc) | 開発者向け内部設計ドキュメント |
| **本リポジトリ** | エンドユーザー向け公開ドキュメント |

## 🚀 クイックスタート

```bash
# 依存インストール
npm install

# 開発サーバー起動
npm run dev
# → http://localhost:4321

# ビルド（静的サイト生成）
npm run build
```

## 🧞 コマンド一覧

| コマンド | 動作 |
|---|---|
| `npm install` | 依存インストール |
| `npm run dev` | 開発サーバー起動（`localhost:4321`） |
| `npm run build` | 本番ビルド（`./dist/`） |
| `npm run preview` | ビルド結果のプレビュー |

## 📏 コンテンツ更新時の注意

- 内部設計ドキュメント（`opsHub-doc`）の仕様変更時は、本リポジトリも同期すること
- ロール/権限の変更は `getting-started/roles.md` に反映
- 入力項目・バリデーションの変更は該当ガイドページに反映
- ステータス遷移の変更は概要ページと操作ガイドの両方に反映
