# Claude Code コマンド要約

2026-04-17 時点で Claude 公式 docs に載っているコマンドを、初心者向けに要約したものです。正本は公式 docs を参照してください。

- Commands: <https://code.claude.com/docs/en/commands>
- CLI reference: <https://code.claude.com/docs/en/cli-reference>

表示されるコマンドは platform、plan、account、environment により一部変わります。

## 最初に覚える slash commands

| コマンド | 用途 |
| --- | --- |
| `/help` | コマンドの入口 |
| `/doctor` | Claude Code の診断 |
| `/status` | バージョン、接続、モデル確認 |
| `/config` | 設定画面を開く |
| `/permissions` | allow / ask / deny を確認する |
| `/memory` | `CLAUDE.md` と auto memory を確認する |
| `/powerup` | 機能発見のレッスン |

## 作業整理でよく使うもの

| コマンド | 用途 |
| --- | --- |
| `/compact` | 会話を圧縮する |
| `/clear` | 新しい会話に切り替える |
| `/resume` | 以前の会話に戻る |
| `/plan` | 計画モードに入る |
| `/review` | ローカルで PR レビューする |
| `/diff` | 変更差分を見る |
| `/tasks` | 背景タスクを見る |

## 発展コマンド

| コマンド | 用途 |
| --- | --- |
| `/hooks` | hooks 設定を見る |
| `/mcp` | MCP 接続を管理する |
| `/agents` | subagent を管理する |
| `/skills` | 利用可能 skill を確認する |
| `/schedule` | routine を作る |
| `/plugin` | plugin を管理する |
| `/remote-control` | remote control を有効化する |
| `/sandbox` | sandbox mode を切り替える |

## 2026-04-17 時点の slash commands 一覧

以下は公式 Commands ページで確認できたコマンドです。

- `/add-dir`
- `/agents`
- `/autofix-pr`
- `/batch`
- `/branch`
- `/btw`
- `/chrome`
- `/claude-api`
- `/clear`
- `/color`
- `/compact`
- `/config`
- `/context`
- `/copy`
- `/cost`
- `/debug`
- `/desktop`
- `/diff`
- `/doctor`
- `/effort`
- `/exit`
- `/export`
- `/extra-usage`
- `/fast`
- `/feedback`
- `/focus`
- `/heapdump`
- `/help`
- `/hooks`
- `/ide`
- `/init`
- `/insights`
- `/install-github-app`
- `/install-slack-app`
- `/keybindings`
- `/less-permission-prompts`
- `/login`
- `/logout`
- `/loop`
- `/mcp`
- `/memory`
- `/mobile`
- `/model`
- `/passes`
- `/permissions`
- `/plan`
- `/plugin`
- `/powerup`
- `/privacy-settings`
- `/recap`
- `/release-notes`
- `/reload-plugins`
- `/remote-control`
- `/remote-env`
- `/rename`
- `/resume`
- `/review`
- `/rewind`
- `/sandbox`
- `/schedule`
- `/security-review`
- `/setup-bedrock`
- `/setup-vertex`
- `/simplify`
- `/skills`
- `/stats`
- `/status`
- `/statusline`
- `/stickers`
- `/tasks`
- `/team-onboarding`
- `/teleport`
- `/terminal-setup`
- `/theme`
- `/tui`
- `/ultraplan`
- `/ultrareview`
- `/upgrade`
- `/usage`
- `/voice`
- `/web-setup`

削除済みとして docs に注記があるもの:

- `/pr-comments`
- `/vim`

## 主要 CLI commands

| コマンド | 用途 |
| --- | --- |
| `claude` | 対話セッション開始 |
| `claude "query"` | 初回プロンプト付きで対話開始 |
| `claude -p "query"` | print mode で実行して終了 |
| `claude -c` | 今のディレクトリの最新会話を継続 |
| `claude -r "<session>"` | 指定会話を再開 |
| `claude update` | 更新 |
| `claude auth login` | ログイン |
| `claude auth logout` | ログアウト |
| `claude auth status` | ログイン状態確認 |
| `claude agents` | subagent 一覧 |
| `claude mcp` | MCP 設定 |
| `claude plugin` | plugin 管理 |
| `claude remote-control` | remote control サーバ起動 |
| `claude setup-token` | 長寿命トークン生成 |

## 初学者が見ておくと良い CLI flags

- `--add-dir`
- `--allowedTools`
- `--dangerously-skip-permissions`
- `--effort`
- `--model`
- `--permission-mode`
- `--print`
- `--resume`
- `--settings`
- `--system-prompt-file`

`--dangerously-skip-permissions` は、この教材では Dev Container ハーネスを理解した上でのみ扱ってください。

