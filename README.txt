Madness MIDI Touch Pad（Windowsインストール対応版 2026-12-16）
GitHub Pages用一式


- index.html … アプリ本体（名前はこのまま変更しない）
- sw.js … オフライン起動用（index.htmlと同じ階層に置く）
- assets/ … マニフェストとアイコン類（フォルダごと置く）


1. このZIPを解凍する。
2. GitHubのリポジトリで「Add file」→「Upload files」を開く。
3. 解凍した中身（index.html、sw.js、assetsフォルダ）をまとめてドラッグ＆ドロップする。
※ ZIPファイル自体をアップロードしてもページにはならない。
※ assetsはフォルダのまま入れる（中身だけをバラバラに置かない）。
4. 「Commit changes」を押す。
5. Settings → Pages で Source を「Deploy from a branch」、Branch を main / (root) にして Save。
6. 1〜2分待って https://<ユーザー名>.github.io/<リポジトリ名>/ を開く。


単体HTML（madness-midi-touch-pad.html）は演奏はできるが、
Service Workerが入らないため、Windowsでの「アプリとしてインストール」や
オフライン起動が確実には使えない。この一式ならその両方に対応する。


新しい一式を受け取ったら、同じ手順で上書きアップロードする。
古い画面が出る場合はURL末尾に?v=2 のように付けて開き直す。
