#!/usr/bin/env node
/**
 * 收錄候選清單：掃 vista.tw 原始碼裡帶職場相關標籤、地圖還沒收、也沒被排除的文章，列成待審清單。
 * 用法：node scripts/candidates.mjs [--site ../vista-official-site] [--since 2026-11-01] [--all]
 *   預設只列「比地圖裡最新一篇文章還新」的文章；--all 列出全部未收。
 * 決定不收的文章請把 slug 加進 data/candidates-ignore.json（附理由），下次就不會再出現。
 * 只讀不寫：收錄仍要人工判斷站別、身分與一句話重點，再加進 data/resources.json。
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";

const arg = (k) => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : undefined; };
const SITE = arg("--site") || "../vista-official-site";
const BLOG = join(SITE, "src/content/blog");
if (!existsSync(BLOG)) { console.error(`找不到官網文章目錄：期望 ${BLOG} 存在`); process.exit(1); }
const matter = createRequire(join(process.cwd(), SITE, "package.json"))("gray-matter");

const TAGS = ["職場", "生產力", "時間管理", "職涯", "職涯發展", "工作術", "溝通", "工作流", "領導力", "職場技能", "求職", "團隊管理", "習慣", "職場寫作", "領導", "目標", "履歷", "目標管理", "溝通表達", "未來職場", "AI職場技能", "工作效率", "目標設定", "主管", "職場競爭力", "中高齡職涯", "覆盤", "上班族", "每日覆盤", "主管心法", "專注力", "自我管理", "簡報", "簡報技巧", "簡報設計", "職場能力", "知識工作者", "效率工具", "職場倦怠", "能量管理", "注意力管理", "會議", "工作習慣", "績效管理", "自我介紹", "提案", "知識管理"];
const R = JSON.parse(readFileSync("data/resources.json", "utf8"));
const have = new Set(R.map((r) => r.id));
const ignore = existsSync("data/candidates-ignore.json") ? JSON.parse(readFileSync("data/candidates-ignore.json", "utf8")) : {};
const latest = R.filter((r) => r.kind === "article" && r.url.startsWith("https://www.vista.tw/")).map((r) => r.date).sort().at(-1);
const since = process.argv.includes("--all") ? "0000" : arg("--since") || latest;

const rows = [];
for (const f of readdirSync(BLOG)) {
  if (!f.endsWith(".md") || /^(en|ja)--/.test(f)) continue;
  const slug = f.replace(/\.md$/, "");
  if (have.has(slug) || ignore[slug]) continue;
  const { data } = matter(readFileSync(join(BLOG, f), "utf8"));
  if (data.draft || (data.lang && data.lang !== "zh-TW")) continue;
  const tags = (data.tags || []).filter((t) => TAGS.includes(t));
  if (!tags.length) continue;
  const date = new Date(data.pubDate).toISOString().slice(0, 10);
  if (date <= since) continue;
  rows.push({ date, slug, title: String(data.title).replace(/\|/g, "｜"), tags: tags.join("、") });
}
rows.sort((a, b) => b.date.localeCompare(a.date));
console.log(`# 職場地圖收錄候選（${since === "0000" ? "全部" : `${since} 之後`}，共 ${rows.length} 篇）\n`);
if (!rows.length) { console.log("沒有新的候選。"); process.exit(0); }
console.log("| 日期 | 標題 | 標籤 | slug |\n|---|---|---|---|");
for (const r of rows) console.log(`| ${r.date} | [${r.title}](https://www.vista.tw/blog/${r.slug}) | ${r.tags} | \`${r.slug}\` |`);
