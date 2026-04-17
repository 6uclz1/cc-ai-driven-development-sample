# `.claude` ディレクトリの見方

Claude Code では、共有したい設定やプロジェクト固有の拡張を `.claude/` に置きます。

## このリポジトリで使っているもの

- [`../../.claude/settings.json`](../../.claude/settings.json)
- [`../../.claude/settings.local.json.example`](../../.claude/settings.local.json.example)
- [`../../.claude/skills/tdd-kickoff/SKILL.md`](../../.claude/skills/tdd-kickoff/SKILL.md)
- [`../../.claude/rules/testing.md`](../../.claude/rules/testing.md)

## `settings.json`

共有設定です。チームでチェックインする前提のルールを書きます。

- `allow`: 毎回聞かなくてよいコマンド
- `ask`: 都度確認したいコマンド
- `deny`: Claude Code に触らせたくない対象

この教材では、読み取り系と学習用コマンドだけを `allow` に寄せています。`git push` や `claude --dangerously-skip-permissions` は `ask` に残しています。

## `settings.local.json`

個人の実験用です。共有しません。例として `settings.local.json.example` を置いています。

## `skills/`

今の Claude Code では、カスタム command は skill に統合されています。この教材の `tdd-kickoff` は、TDD の始め方を固定手順として再利用する例です。

Claude Code を起動したら、次を試してください。

```text
/tdd-kickoff 演習1の failing test を直したい
```

## `rules/`

ここには「特定パスでだけ効くルール」を置けます。この教材では TypeScript と test ファイルに対して、TDD で進める前提を追加しています。

## `CLAUDE.md` との関係

Claude Code は `AGENTS.md` ではなく `CLAUDE.md` を読みます。このリポジトリでは [`../../CLAUDE.md`](../../CLAUDE.md) が [`../../AGENTS.md`](../../AGENTS.md) を import する形にしてあり、他のエージェント向けルールと重複しない構造を見せています。

