Madness MIDI Touch Pad（2026-12-18 微調整版）
GitHub Pagesへ上書きするための一式

初期設定:
- うねり: オフ（速さ3.8Hz / 深さ35%）
- ディストーション: オフ（量10%）
- オクターバー: オン（下0% / 上60%）
- パッド文字: オフ
- アタック: 0% / サスティン: 20ms
- フィルター最初の閉じ具合: 222Hz / スライドの効き: 35%
- 全体表示ボタン: 右上の小さい「・」
- 接続テストと接続ログ表示は削除済み
- パッド文字オン時は「フィルター / 開き具合 / ワブル」だけ表示

上書き手順（リポジトリを作り直す必要はありません）:
1. このZIPを解凍する。
2. GitHubのリポジトリ juokuk-create/madness-midi-touch-pad で
   「Add file」→「Upload files」を開く。
3. 解凍した中身（index.html、sw.js、assetsフォルダ、README.txt）を
   まとめてドラッグ＆ドロップする。
   ※ ZIPファイル自体はアップロードしない。
   ※ assetsはフォルダのまま入れる。
4. 「Commit changes」を押す。Pagesの設定は変更不要。
5. 反映まで少し待って https://juokuk-create.github.io/madness-midi-touch-pad/ を開く。
   古い画面が出る場合はページを閉じて開き直すか、URL末尾に ?v=20261218b を付ける。

ファイル:
- index.html … アプリ本体（名前は変更しない）
- sw.js … オフライン起動用（index.htmlと同じ階層）
- assets/ … マニフェストとアイコン類
