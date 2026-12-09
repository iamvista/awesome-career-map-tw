# コントリビューション

<!-- ../CONTRIBUTING.md の日本語訳（人手で翻訳）。原文が変わったらこのファイルも更新してください -->

このマップをより充実させるお手伝いをありがとうございます。会社員、管理職、求職者、職場研修講師、キャリアコンサルタントのどなたでも参加できます。プログラミングの知識は不要です。

1. **キャリアリソースの推薦**：[推薦フォーム](https://github.com/iamvista/awesome-career-map-tw/issues/new?template=recommend-resource.yml)に、URL と、そのリソースがどんな仕事上の悩みを解決するかを一文で書いてください（フォームは中国語です）。
2. **職場研修講師・キャリアコンサルタント・人事担当者としての掲載**：[掲載著者に応募する](JOIN.md)をご覧ください。
3. **リンク切れや誤字の報告**：[issue を作成](https://github.com/iamvista/awesome-career-map-tw/issues/new)するか、そのまま PR を送ってください。
4. **GitHub を使わない場合**：https://www.vista.tw/contact から、同じ内容をメールで送ってください。

## 掲載基準

- 職場で仕事をうまく進める、はっきり伝える、評価や昇進を勝ち取る、仕事を見つける、キャリアを設計する方法を教える内容で、どんな職場の悩みを解決するかを説明できること。
- 主に繁体字中国語で書かれている、または台湾の会社員に特に役立つこと。
- 無料のリソースは、支払いもログインもなしで中身が読めること。
- キャリア手冊、本、有料講座も掲載できますが、各ステップ末尾の「有料で深める」と [PRODUCTS.md](PRODUCTS.md) にのみ載せます。メンテナーを含むすべての作者に同じルールを適用します。
- 「採用保証」「昇給保証」「3日でマネジャーに」を売りにしたリソースは掲載しません。履歴書の代筆、人材派遣の求人広告、マルチ商法も掲載しません。

人間関係で掲載を決めることはありません。基準を満たしていれば掲載します。

## データの形式

PR を直接送る場合、データはすべて `data/` にあります。編集したらビルドを一度実行してください。

```bash
npm ci
node scripts/build.mjs
node scripts/lint-zh.mjs
```

`data/resources.json`：リソース 1 件につき 1 エントリー。

```json
{
  "id": "kebab-case-id",
  "kind": "article",
  "title": "タイトル",
  "url": "https://完全な URL",
  "date": "2026-12-01",
  "creator": "作者の slug（data/creators.json に対応）",
  "stations": ["review"],
  "roles": ["staff", "manager"],
  "takeaway": "そのリソースが読者のどんな職場の悩みを解決するかを一文で（中国語 40 字以内）",
  "featured": false,
  "paid": false
}
```

- `kind`：`article`（記事とニュースレター）、`video`（動画と Podcast。`videoKind` に `interview`／`talk`／`podcast`／`own` を、`channel` も追加）、`slides`（スライド）、`tool`（ツール）、`handbook`（無料ハンドブック）、`course`（講座）、`pack`（キャリア手冊とツールキット。必ず `paid: true`）、`community`（コミュニティと会員プラン）、`book`（本。`publisher` を追加し、必ず `paid: true`）。
- `stations`：`culture`、`efficiency`、`time`、`communication`、`managing-up`、`review`、`promotion`、`job-search`、`career`、`ai`。先頭が主ステップです。
- `roles`：`newbie`、`staff`、`manager`、`switcher`、`midcareer`。

`stations/`、`roles/`、`creators/`、`ARTICLES.md`、`VIDEOS.md`、`PRODUCTS.md`、`CREATORS.md`、`zh-CN/` は生成ファイルです。直接編集しないでください。`en/` と `ja/` の中身も、手書きの翻訳である `CONTRIBUTING.md`、`JOIN.md`、`MAINTAINER.md` を除いてすべて生成ファイルです。

## 多言語版

- **簡体字中国語**は、繁体字中国語から OpenCC で自動変換しています。
- **英語と日本語**の訳文は `i18n/curated.<lang>.json`（ステップ、読者タイプ、著者）と `i18n/resources.<lang>.json`（リソースの id ごとに `title` と `takeaway`）にあり、README のテンプレートは `i18n/README.<lang>.md` です。リソースを追加したら、英語と日本語の訳文も追加してください。訳文がない項目はビルド時に警告が出るだけで、とりあえず中国語のまま表示されます。vista.tw の記事タイトルは公式サイトの英語版・日本語版の訳を使い、リンクも `/en/blog/`、`/ja/blog/` に自動で切り替わります。

## メンテナー向け：新しい記事を定期的に追加する

`npm run candidates` は vista.tw のソース（既定のパスは `../vista-official-site`）を調べ、職場関連のタグが付いていて、まだマップに載っていない新しい記事を一覧にします。1 本ずつ判断して、載せるものは `data/resources.json` に追加し、載せないものは slug と理由を `data/candidates-ignore.json` に書いてください。次回からは一覧に出なくなります。`--all` を付けると、未掲載の記事をすべて表示します。

毎週月曜日に GitHub Actions がすべてのリンクを確認し、リンク切れが見つかると `link-check` ラベルの issue を自動で作成します。

## 用字

CI では次を確認します：「台」ではなく「臺」を使う、「批量」ではなく「批次」を使う、中国語の段落は全角句読点を使う、単線のダッシュを使わない、「神器」「秒殺」「躺著賺」のような大げさな表現を使わない。これらは中国語の原文にのみ適用されます。
