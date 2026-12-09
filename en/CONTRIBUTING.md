# Contributing

Thank you for helping make this map more complete. Any office worker, manager, job seeker, workplace trainer or career coach can take part, and no coding is required.

1. **Recommend a career resource**: [open the recommendation form](https://github.com/iamvista/awesome-career-map-tw/issues/new?template=recommend-resource.yml) and give the URL plus a sentence on which problem at work it solves. (The form itself is in Chinese; English submissions are fine.)
2. **Workplace trainers, career coaches and HR professionals, join the map**: see [Join as a Listed Author](JOIN.md).
3. **Report a broken link or typo**: [open an issue](https://github.com/iamvista/awesome-career-map-tw/issues/new), or send a pull request directly.
4. **Not on GitHub?** Send the same information via https://www.vista.tw/contact .

The map is maintained in Traditional Chinese, and the English pages are translated from it.

## Inclusion criteria

- The resource teaches how to do good work, communicate clearly, earn a good review and promotion, land a job or plan a career, and you can say which workplace problem it solves.
- Mainly in Traditional Chinese, or especially useful to office workers in Taiwan.
- Free resources must show substantial content without payment or login.
- Career toolkits, books and paid courses may be listed, but only in the "Paid extras" at the end of each station and in [PRODUCTS.md](PRODUCTS.md), with the same rules for every author, the maintainer included.
- We don't include resources whose selling point is "guaranteed job offer", "guaranteed raise" or "become a manager in three days". We also don't include résumé ghostwriting, staffing-agency recruitment ads or multi-level marketing.

We don't decide whom to include based on personal connections: if a resource meets the criteria, it goes in.

## Data format

If you want to send a pull request directly, all data lives in `data/`. After editing, run the build once:

```bash
npm ci
node scripts/build.mjs
node scripts/lint-zh.mjs
```

`data/resources.json`: one entry per resource.

```json
{
  "id": "kebab-case-id",
  "kind": "article",
  "title": "Title",
  "url": "https://full-url",
  "date": "2026-12-01",
  "creator": "author slug, matching data/creators.json",
  "stations": ["review"],
  "roles": ["staff", "manager"],
  "takeaway": "One sentence on which workplace problem it helps the reader solve, within 40 Chinese characters",
  "featured": false,
  "paid": false
}
```

- `kind`: `article` (articles and newsletters), `video` (videos and podcasts; also add `videoKind`: `interview`, `talk`, `podcast` or `own`, plus `channel`), `slides`, `tool`, `handbook` (free handbook), `course`, `pack` (career toolkits and kits; always `paid: true`), `community` (communities and membership plans), `book` (also add `publisher`; always `paid: true`).
- `stations`: `culture`, `efficiency`, `time`, `communication`, `managing-up`, `review`, `promotion`, `job-search`, `career`, `ai`; the first one is the main station.
- `roles`: `newbie`, `staff`, `manager`, `switcher`, `midcareer`.

`stations/`, `roles/`, `creators/`, `ARTICLES.md`, `VIDEOS.md`, `PRODUCTS.md`, `CREATORS.md` and `zh-CN/` are generated files; don't edit them by hand. The same goes for everything under `en/` and `ja/`, except the hand-translated `CONTRIBUTING.md`, `JOIN.md` and `MAINTAINER.md`.

## Translations

- **Simplified Chinese** is converted automatically from Traditional Chinese with OpenCC.
- **English and Japanese** translations live in `i18n/curated.<lang>.json` (stations, roles, authors) and `i18n/resources.<lang>.json` (keyed by resource id, with `title` and `takeaway`). The README templates are `i18n/README.<lang>.md`. After adding a resource, add its English and Japanese translations. When a translation is missing, the build only warns and shows the Chinese text for now. Titles of vista.tw articles reuse the site's own English and Japanese translations, and links switch to `/en/blog/` and `/ja/blog/` automatically.

## Maintainers: adding new articles regularly

`npm run candidates` scans the vista.tw source (default path `../vista-official-site`) and lists new articles that carry workplace-related tags but are not on the map yet. Review them one by one: add the ones to include to `data/resources.json`, and write the slug and reason of the ones to skip into `data/candidates-ignore.json`, so they are not listed again. Add `--all` to list every article that is not yet included.

Every Monday, GitHub Actions checks all the links, and when it finds a broken one it opens an issue labeled `link-check`.

## Wording

CI checks the Chinese data: it requires 臺 rather than 台, 批次 rather than 批量, full-width punctuation in Chinese paragraphs, no single-line dashes, and no exaggerated terms such as 神器, 秒殺 or 躺著賺.
