# Claude Code 初心者向けチュートリアル

Claude Code を初めて触る人が、次の 2 つを短時間で体験できるように作った教材です。

- Claude Code の基本操作
- セキュリティハーネス付き Dev Container の中で Claude Code を動かす流れ

標準ルートは **VS Code + Dev Containers** です。ローカル直実行より先に、まずコンテナで開いてください。

初期指示プロンプト
```md
Claude Code を初めて触る人向けのチュートリアルプロジェクトを作成して下さい。
プロジェクト配下の.claudeやどう使うのかの説明、claude公式のドキュメントから現状存在するコマンド一覧を提供。/powerupを使ったチュートリアルの紹介。
`.devcontainer`を使ったハーネス設計。`.claude/settings.json`でのコマンド許可設定の紹介。
これ以外にもあなたの方で必要だと思うものを説明する形としたいです。上記の実行計画を作成して下さい。
```

## このリポジトリで学べること

- `/help`、`/doctor`、`/status`、`/permissions`、`/memory`、`/powerup` の役割
- `CLAUDE.md` と `.claude/` の使い分け
- `.claude/settings.json` の allow / ask / deny 設定
- Claude Code に自然言語で依頼しながら TDD で進める流れ
- allowlist 型 firewall を持つ `.devcontainer` の考え方
- ハーネス内で `claude --dangerously-skip-permissions` を検討する前提条件

## 前提

- Node.js 24 以上
- VS Code
- Dev Containers 拡張
- Claude.ai か Anthropic Console のアカウント

## 最初の 15 分

1. このリポジトリを VS Code で開き、`Reopen in Container` を選ぶ
2. ターミナルで `node -v` を実行し、`v24.x` 以上であることを確認する
3. `claude doctor` を実行して Claude Code の状態を確認する
4. Claude Code を起動して `/help` を実行する
5. 続けて `/powerup` を実行し、機能発見の導線を体験する
6. `/permissions` を開き、[`./.claude/settings.json`](./.claude/settings.json) を読む
7. `npm run verify` を実行する
8. `npm run test:exercise:1` を実行し、最初の演習を始める

`/powerup` は便利ですが、コマンド一覧の代わりではありません。コマンド参照は [docs/reference/commands.md](./docs/reference/commands.md) を使ってください。

## リポジトリ構成

- [`README.md`](./README.md): 入口
- [`CLAUDE.md`](./CLAUDE.md): Claude Code が最初に読むプロジェクト指示
- [`.claude/settings.json`](./.claude/settings.json): 共有する permission 設定
- [`.devcontainer/devcontainer.json`](./.devcontainer/devcontainer.json): Dev Container 定義
- [`docs/reference/commands.md`](./docs/reference/commands.md): 2026-04-17 時点のコマンド要約
- [`docs/tutorials/powerup.md`](./docs/tutorials/powerup.md): `/powerup` チュートリアル
- [`docs/tutorials/devcontainer-security.md`](./docs/tutorials/devcontainer-security.md): セキュリティハーネス解説
- [`docs/tutorials/claude-directory.md`](./docs/tutorials/claude-directory.md): `.claude` の使い方
- [`docs/tutorials/exercises.md`](./docs/tutorials/exercises.md): 演習ガイド
- [`src/`](./src): 正常系サンプルアプリ
- [`exercises/`](./exercises): 演習用シナリオ

## ルートのサンプルアプリ

ルートのコードは、Claude Code で扱いやすい最小の TypeScript CLI です。ここは常に green を保つ前提です。

- `npm run cli -- add "Read /help"`
- `npm run cli -- summary`
- `npm run verify`

## 演習

- 演習 1: `npm run test:exercise:1`
- 演習 2: `npm run test:exercise:2`
- 演習 3: `npm run test:exercise:3`

演習 1 と 2 は、開始時点で失敗テストがあります。Claude Code に調査と修正を依頼してください。演習 3 はテストを壊さずに重複を減らす題材です。

詳しくは [docs/tutorials/exercises.md](./docs/tutorials/exercises.md) を参照してください。

## よく使うコマンド

- `npm run verify`: ルートの lint / typecheck / test
- `npm run verify:harness`: `.devcontainer` のハーネス検証
- `npm run test:exercise:1`: バグ修正演習
- `npm run test:exercise:2`: 機能追加演習
- `npm run test:exercise:3`: リファクタ演習

## 公式資料

- Commands: <https://code.claude.com/docs/en/commands>
- CLI reference: <https://code.claude.com/docs/en/cli-reference>
- Settings: <https://docs.anthropic.com/en/docs/claude-code/settings>
- Permissions: <https://code.claude.com/docs/en/permissions>
- Memory: <https://code.claude.com/docs/en/memory>
- Devcontainer: <https://code.claude.com/docs/en/devcontainer>
- Security: <https://docs.anthropic.com/en/docs/claude-code/security>

