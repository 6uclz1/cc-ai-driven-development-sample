# 演習ガイド

この教材では、ルートのサンプルアプリは green を保ちます。実践練習は `exercises/` 側で行います。

## 演習 1: バグ修正

- 対象: [`../../exercises/exercise-1-bugfix`](../../exercises/exercise-1-bugfix)
- 開始コマンド: `npm run test:exercise:1`
- ゴール: failing test を通し、open 件数の数え方を直す

最初の依頼例:

```text
演習1の failing test の原因を調べて、最小修正で green にしてください。TDD で進めてください。
```

通常モードでは `.claude/settings.json` の範囲で許可確認が入ります。ハーネス運用では、コンテナのネットワーク制限が先に効きます。

## 演習 2: 機能追加

- 対象: [`../../exercises/exercise-2-feature`](../../exercises/exercise-2-feature)
- 開始コマンド: `npm run test:exercise:2`
- ゴール: priority で backlog を絞り込めるようにする

最初の依頼例:

```text
演習2の failing test を満たす実装計画を短く出してから、その計画どおりに実装してください。
```

ここでは plan-first を意識してください。

## 演習 3: リファクタ

- 対象: [`../../exercises/exercise-3-refactor`](../../exercises/exercise-3-refactor)
- 開始コマンド: `npm run test:exercise:3`
- ゴール: 挙動を変えずに重複を減らす

最初の依頼例:

```text
演習3のコードをレビューして、重複を減らせるならテストを保ったまま最小リファクタをしてください。
```

## 通常モードとハーネスモード

- 通常モード: `/permissions` と `.claude/settings.json` を中心に Claude Code の許可モデルを学ぶ
- ハーネスモード: Dev Container の firewall と volume 分離を前提に、より強い自動化を試す

