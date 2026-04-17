# Dev Container セキュリティハーネス

このリポジトリの `.devcontainer` は、単なる再現環境ではありません。**Claude Code をコンテナの中で動かすためのセキュリティハーネス**として設計しています。

## 目的

- Claude Code の作業環境をホスト OS から分離する
- `.claude` 認証情報をコンテナ専用 volume に閉じ込める
- 外向き通信を allowlist で制限する
- Dev Container を開いた直後に Claude Code を使えるようにする

## 主要ファイル

- [`../../.devcontainer/devcontainer.json`](../../.devcontainer/devcontainer.json)
- [`../../.devcontainer/Dockerfile`](../../.devcontainer/Dockerfile)
- [`../../.devcontainer/init-firewall.sh`](../../.devcontainer/init-firewall.sh)
- [`../../.devcontainer/verify-harness.sh`](../../.devcontainer/verify-harness.sh)
- [`../../.devcontainer/allowlist.domains`](../../.devcontainer/allowlist.domains)
- [`../../.devcontainer/post-create.sh`](../../.devcontainer/post-create.sh)

## ハーネスがやっていること

- Node.js 24 ベースのイメージを使う
- `git`、`zsh`、`ripgrep`、`gh`、`iptables` などを事前導入する
- コンテナ内ユーザーは `claude` に固定する
- `/home/claude/.claude` はホスト直共有ではなく volume に置く
- firewall 初期化で default deny の egress 制御を入れる
- 許可ドメインだけに HTTPS アクセスできる状態を作る

## allowlist

初期 allowlist は次です。

- `registry.npmjs.org`
- `github.com`
- `api.github.com`
- `raw.githubusercontent.com`
- `objects.githubusercontent.com`
- `claude.ai`
- `api.anthropic.com`
- `console.anthropic.com`
- `docs.anthropic.com`

DNS と SSH は別途許可します。

## 実行手順

1. Dev Container で開く
2. `node -v` と `claude doctor` を確認する
3. `npm run verify` を実行する
4. `npm run verify:harness` を実行する

## `--dangerously-skip-permissions` について

このハーネスは、Claude Code をより隔離された環境で動かす前提を作ります。そのため、**限定された環境では** `claude --dangerously-skip-permissions` を検討しやすくなります。

ただし、これは安全を完全保証しません。コンテナ内でアクセスできる認証情報やファイルは、依然として流出対象になりえます。trusted repository でのみ使ってください。

