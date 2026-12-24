import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { analyzeRankMath, wordCount, stripHtml } from "../src/lib/rankmath.js";
import { KEYWORDS } from "../src/data/keywords.js";
import { COPY_BATCH4 } from "./keyword-copy-batch4.mjs";
import { NOTES } from "./keyword-long-notes.mjs";
import { DENSITY_A } from "./density-batch4-a.mjs";
import { DENSITY_B } from "./density-batch4-b.mjs";
import { DENSITY_C } from "./density-batch4-c.mjs";
import { DENSITY_D } from "./density-batch4-d.mjs";
import pho from "../src/data/nha-pho-samples.json" with { type: "json" };
import nhat from "../src/data/nha-mai-nhat-samples.json" with { type: "json" };
import tan from "../src/data/nha-tan-co-dien-samples.json" with { type: "json" };

const DENSITY = { ...DENSITY_A, ...DENSITY_B, ...DENSITY_C, ...DENSITY_D };
const FILLER = new Set([
  "Chụp lại chỗ vừa sửa sau trận mưa nếu việc đó là chống thấm.",
  "Ghi ngày dự phòng mưa cạnh các lần đổ bê tông chính.",
  "Đánh dấu mốc đã xong trên bản tiến độ gia chủ đang giữ.",
  "Ghi mốc này trên bản tiến độ đã gửi cho gia chủ.",
  "Hỏi giám sát ngay khi mốc trên lịch không khớp hiện trường.",
  "Hỏi lại nếu dự toán lệch với những gì đã đo tại chỗ.",
  "Ghi việc này vào biên bản buổi đo tại nhà.",
  "Giữ bản sao nhật ký cùng hồ sơ nhà đến hết hạn bảo hành.",
  "Hỏi ngay trong ngày nếu thiếu ảnh thép hoặc ảnh chống thấm.",
  "Lưu ảnh theo từng mốc móng, sàn, mái để lúc cần tìm lại nhanh.",
  "Ghi ngày và hạng mục trên trang nhật ký.",
  "Hỏi tên người giám sát trước ngày khởi công công trình.",
  "Đối chiếu tên pháp nhân và mã số thuế trước khi tạm ứng.",
  "Giữ hợp đồng và bản vẽ đã duyệt đến hết hạn bảo hành.",
  "Hỏi rõ việc này trước khi ký hợp đồng.",
]);

const articlesUrl = new URL("../src/data/keyword-articles.json", import.meta.url);
const newsUrl = new URL("../src/data/keyword-news.json", import.meta.url);
const articles = JSON.parse(readFileSync(articlesUrl, "utf8"));
const news = JSON.parse(readFileSync(newsUrl, "utf8"));
const NEW_SLUGS = new Set(Object.keys(COPY_BATCH4));
const NEW_ITEMS = KEYWORDS.filter((item) => NEW_SLUGS.has(item.slug));
if (NEW_ITEMS.length !== 60) throw new Error(`Cần 60 từ khóa, đang có ${NEW_ITEMS.length}`);
if (NEW_ITEMS.some((item) => !NOTES[item.slug])) throw new Error("Thiếu bài dài");

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function cap(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}
function hash(s) {
  let h = 2166136261;
  for (const ch of String(s)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}
function photos(samples) {
  return samples.flatMap((item) => [item.cover, ...(item.images || [])]).filter(Boolean);
}
const SKIP_THUMB = new Set([
  "/mau-nha/nhat/06/01.jpg",
  "/mau-nha/nhat/08/01.jpg",
  "/mau-nha/tan/02/01.jpg",
  "/mau-nha/tan/04/01.jpg",
  "/mau-nha/tan/11/01.jpg",
]);
const PHO = photos(pho).filter((src) => !SKIP_THUMB.has(src));
const NHAT = photos(nhat).filter((src) => !SKIP_THUMB.has(src));
const TAN = photos(tan).filter((src) => !SKIP_THUMB.has(src));
const INTERIOR = [
  "/interior/noi-that-luxury-modern-villa.png",
  "/interior/combo-2-phong-ngu-phong-khach.png",
  "/interior/noi-that-tan-co-dien.jpg",
  "/interior/ke-tivi.jpg",
  "/interior/combo-noi-that-danh-cho-can-ho.png",
  "/bai/thiet-ke-noi-that-nha-pho-1.png",
  "/bai/combo-noi-that-can-ho-1.png",
  "/bai/noi-that-phong-khach-tan-co-dien-1.png",
  "/bai/thi-cong-noi-that-nha-pho-1.png",
];
const INTERIOR_NHAT = [
  "/interior/noi-that-luxury-modern-villa.png",
  "/mau-nha/pho/01/10.jpg",
  "/mau-nha/pho/07/08.jpg",
  "/mau-nha/pho/11/02.jpg",
  "/bai/thiet-ke-noi-that-nha-pho-1.png",
  "/interior/noi-that-phong-cach-nhat.png",
];
const LIVING = [
  "/mau-nha/pho/01/10.jpg",
  "/mau-nha/pho/02/02.jpg",
  "/mau-nha/pho/03/02.jpg",
  "/mau-nha/pho/03/10.jpg",
  "/mau-nha/pho/06/22.jpg",
  "/mau-nha/pho/07/08.jpg",
  "/mau-nha/pho/11/02.jpg",
  "/mau-nha/pho/11/03.jpg",
  "/mau-nha/pho/12/08.jpg",
  "/mau-nha/pho/13/12.jpg",
  "/interior/noi-that-luxury-modern-villa.png",
  "/interior/ke-tivi.jpg",
  "/interior/combo-2-phong-ngu-phong-khach.png",
  "/bai/thiet-ke-noi-that-nha-pho-1.png",
  "/bai/combo-noi-that-can-ho-1.png",
];
const KITCHEN = [
  "/mau-nha/pho/01/07.jpg",
  "/mau-nha/pho/04/03.jpg",
  "/mau-nha/pho/06/02.jpg",
  "/mau-nha/pho/08/03.jpg",
  "/mau-nha/pho/08/04.jpg",
  "/mau-nha/pho/08/15.jpg",
  "/mau-nha/pho/10/17.jpg",
  "/mau-nha/pho/11/16.jpg",
  "/mau-nha/pho/12/09.jpg",
];
const FACADE = [
  "/mau-nha/pho/01/08.jpg",
  "/mau-nha/pho/02/01.jpg",
  "/mau-nha/pho/03/01.jpg",
  "/mau-nha/pho/03/07.jpg",
  "/mau-nha/pho/04/02.jpg",
  "/mau-nha/pho/04/04.jpg",
  "/mau-nha/pho/05/11.jpg",
  "/mau-nha/pho/06/01.jpg",
  "/mau-nha/pho/06/12.jpg",
  "/mau-nha/pho/07/01.jpg",
  "/mau-nha/pho/08/01.jpg",
  "/mau-nha/pho/10/01.jpg",
  "/mau-nha/pho/11/19.jpg",
  "/mau-nha/pho/12/03.jpg",
  "/mau-nha/pho/13/04.jpg",
  "/bai/xay-nha-tron-goi-tphcm-1.png",
  "/bai/xay-nha-pho-5x20-1.png",
  "/bai/thiet-ke-nha-pho-tphcm-1.png",
  "/bai/xay-nha-hoan-thien-tphcm-1.png",
  "/bai/xay-nha-4-tang-tphcm-1.png",
  "/bai/xay-nha-3-tang-tphcm-1.png",
  "/bai/xay-nha-1-tret-1-lau-tphcm-1.png",
  "/bai/xay-nha-1-tret-1-lau-tphcm-2.png",
  "/bai/thiet-ke-nha-5x20-1.png",
  "/bai/thiet-ke-nha-ong-hep-1.png",
  "/bai/thiet-ke-mat-tien-nha-pho-1.png",
  "/bai/xay-nha-hoan-thien-tphcm-2.png",
  "/bai/xay-nha-4-tang-tphcm-2.png",
  "/bai/xay-nha-3-tang-tphcm-2.png",
  "/bai/xay-nha-1-tret-2-lau-tphcm-1.png",
  "/bai/thiet-ke-nha-pho-tphcm-2.png",
  "/bai/thiet-ke-nha-3-tang-tphcm-1.png",
  "/bai/thiet-ke-nha-4x16-1.png",
  "/bai/mau-nha-hien-dai-1.png",
  "/bai/cong-ty-xay-nha-tron-goi-tphcm-1.png",
  "/bai/cong-ty-xay-dung-nha-o-tphcm-1.png",
  "/bai/phoi-canh-3d-nha-pho-1.png",
  "/bai/thiet-ke-nha-1-tret-1-lau-1.png",
  "/bai/xay-nha-1-tret-2-lau-tphcm-2.png",
  "/bai/thiet-ke-nha-3-tang-tphcm-2.png",
  "/bai/cong-ty-xay-nha-tron-goi-tphcm-2.png",
  "/bai/thiet-ke-nha-2-mat-tien-2.png",
  "/bai/xay-nha-ong-tphcm-5.png",
  "/bai/nha-thau-xay-dung-uy-tin-tphcm-2.png",
  "/bai/thi-cong-nha-pho-tphcm-5.png",
];
const REPAIR_SHOTS = [
  "/news/news-cai-tao.jpg",
  "/bai/xay-nha-ong-tphcm-1.png",
  "/bai/xay-nha-pho-5x20-2.png",
  "/bai/xay-nha-ong-tphcm-2.png",
  "/bai/cai-tao-nha-tan-co-dien-1.png",
  "/bai/xay-nha-ong-tphcm-4.png",
];
const ROUGH_SHOTS = [
  "/news/news-phan-tho.jpg",
  "/bai/xay-nha-phan-tho-tphcm-1.png",
  "/bai/xay-nha-tron-goi-tphcm-3.png",
  "/bai/xay-nha-khong-phat-sinh-chi-phi-1.png",
  "/bai/xay-nha-pho-5x20-4.png",
  "/bai/xay-nha-phan-tho-tphcm-2.png",
  "/bai/thi-cong-nha-pho-tphcm-1.png",
  "/bai/thi-cong-nha-o-dan-dung-tphcm-1.png",
  "/bai/nha-thau-xay-dung-uy-tin-tphcm-1.png",
  "/bai/xay-nha-tan-co-dien-tphcm-1.png",
  "/bai/thi-cong-nha-pho-tphcm-2.png",
  "/bai/thi-cong-nha-pho-tphcm-3.png",
  "/bai/thi-cong-nha-pho-tphcm-4.png",
  "/bai/xay-nha-ong-tphcm-4.png",
];
const REPAIR = [...REPAIR_SHOTS, ...FACADE];
const ROUGH = [...ROUGH_SHOTS, ...FACADE];
const NHAT_COVER = [
  "/mau-nha/nhat/02/01.jpg",
  "/mau-nha/nhat/05/01.jpg",
  "/mau-nha/nhat/06/02.jpg",
  "/mau-nha/nhat/07/01.jpg",
  "/mau-nha/nhat/08/02.jpg",
  "/mau-nha/nhat/09/01.jpg",
  "/mau-nha/nhat/10/01.jpg",
  "/mau-nha/nhat/13/01.jpg",
  "/mau-nha/nhat/02/02.jpg",
  "/mau-nha/nhat/07/02.jpg",
  "/mau-nha/nhat/10/03.jpg",
];
const TAN_COVER = [
  "/mau-nha/tan/01/01.jpg",
  "/mau-nha/tan/02/02.jpg",
  "/mau-nha/tan/03/01.jpg",
  "/mau-nha/tan/04/02.jpg",
  "/mau-nha/tan/05/01.jpg",
  "/mau-nha/tan/06/01.jpg",
  "/mau-nha/tan/07/01.jpg",
  "/mau-nha/tan/08/01.jpg",
  "/mau-nha/tan/09/01.jpg",
  "/mau-nha/tan/10/01.jpg",
  "/mau-nha/tan/11/02.jpg",
  "/mau-nha/tan/12/01.jpg",
  "/bai/thiet-ke-nha-tan-co-dien-1.png",
  "/bai/nha-pho-tan-co-dien-1.png",
  "/bai/mat-tien-nha-pho-tan-co-dien-1.png",
  "/bai/xay-nha-tan-co-dien-tphcm-2.png",
];
const VILLA = [
  "/villas/villa-cong-lon.jpg",
  "/villas/villa-mansard-rong.jpg",
  "/villas/villa-goc-lon.jpg",
  "/villas/neo-01.jpg",
  "/villas/neo-02.jpg",
  "/villas/neo-03.jpg",
  "/villas/khach-01.jpg",
  "/bai/xay-biet-thu-san-vuon-1.png",
  "/bai/thiet-ke-biet-thu-tphcm-1.png",
  "/bai/xay-nha-chia-khoa-trao-tay-1.png",
];
const EXTERIOR = [...FACADE, ...NHAT_COVER, ...TAN_COVER, ...VILLA];

function topicKind(item) {
  const t = item.phrase.toLowerCase();
  if (/bếp|tủ bếp/.test(t)) return "kitchen";
  if (/phòng khách/.test(t)) return "living";
  if (/nội thất/.test(t) && /mái nhật|mai nhat/.test(t)) return "interior-nhat";
  if (/nội thất|căn hộ/.test(t)) return "interior";
  if (/mái nhật|mai nhat/.test(t)) return "nhat";
  if (/tân cổ|cổ điển|mansard/.test(t)) return "tan";
  if (/biệt thự|sân vườn/.test(t)) return "villa";
  if (/cải tạo|sửa chữa|sửa nhà|chống thấm|gia cố/.test(t)) return "repair";
  if (/đổ bê tông|phần thô/.test(t)) return "rough";
  return "facade";
}
function poolFor(item) {
  const kind = topicKind(item);
  if (kind === "kitchen") return KITCHEN;
  if (kind === "living") return LIVING;
  if (kind === "interior-nhat") return INTERIOR_NHAT;
  if (kind === "interior") return INTERIOR;
  if (kind === "nhat") return NHAT_COVER;
  if (kind === "tan") return TAN_COVER;
  if (kind === "villa") return VILLA;
  if (kind === "repair") return REPAIR;
  if (kind === "rough") return ROUGH;
  return FACADE;
}

const usedCovers = new Set();
function pickImages(item, index) {
  const pool = poolFor(item).filter((src) => existsSync(new URL(`../public${src}`, import.meta.url)));
  if (pool.length < 6) throw new Error(`Thiếu ảnh cho ${item.slug}`);
  const start = (hash(item.slug) + index * 3) % pool.length;
  const ordered = pool.map((_, i) => pool[(start + i) % pool.length]);
  const kind = topicKind(item);
  const interiorTopic = kind === "kitchen" || kind === "living" || kind === "interior" || kind === "interior-nhat";
  const coverPrefer = kind === "repair"
    ? [...REPAIR_SHOTS, ...ordered]
    : kind === "rough"
      ? [...ROUGH_SHOTS, ...ordered]
      : kind === "interior-nhat"
        ? ["/interior/noi-that-luxury-modern-villa.png", "/mau-nha/pho/01/10.jpg", "/mau-nha/pho/07/08.jpg", "/mau-nha/pho/11/02.jpg", ...ordered]
        : ordered;
  const cover = coverPrefer.find((src) => pool.includes(src) && !usedCovers.has(src))
    || ordered.find((src) => !usedCovers.has(src))
    || ordered[0];
  if (!cover) throw new Error(`Hết ảnh bìa cho ${item.slug}`);
  usedCovers.add(cover);
  const bodyOrder = kind === "repair" ? [...REPAIR_SHOTS, ...ordered] : kind === "rough" ? [...ROUGH_SHOTS, ...ordered] : ordered;
  const body = [];
  for (const src of bodyOrder) {
    if (body.length >= 5) break;
    if (src !== cover && pool.includes(src) && !body.includes(src)) body.push(src);
  }
  if (body.length < 5) throw new Error(`Thiếu ảnh nội dung cho ${item.slug}`);
  return { cover, body };
}
function relatedOf(item) {
  const same = KEYWORDS.filter((k) => k.group === item.group && k.slug !== item.slug);
  const a = same[hash(item.slug) % same.length];
  let b = same[(hash(item.slug) + 3) % same.length];
  if (b.slug === a.slug) b = same[(hash(item.slug) + 5) % same.length];
  return [a, b];
}
function titleOf(kw) {
  const head = cap(kw);
  const title = `${head}: khảo sát 2026, báo giá minh bạch, gia chủ yên tâm`;
  const half = title.slice(0, Math.ceil(title.length * 0.5));
  if (!half.toLowerCase().includes(kw.toLowerCase())) {
    return `${head} 2026 — ${head}: khảo sát thực tế, báo giá minh bạch, gia chủ yên tâm`;
  }
  return title;
}
function descOf(kw, lead) {
  let text = `${cap(kw)} — ${lead}`.replace(/\s+/g, " ").trim();
  if (text.length < 120) text = `${text} Khảo sát trước khi chốt dự toán năm 2026.`;
  if (text.length > 158) {
    const cut = text.slice(0, 158);
    const sp = cut.lastIndexOf(" ");
    text = (sp > 90 ? cut.slice(0, sp) : cut).trim();
  }
  if (!text.toLowerCase().includes(kw.toLowerCase())) text = `${cap(kw)}. ${text}`.slice(0, 158);
  return text;
}
function orderedPhotos(samples) {
  const covers = samples.map((item) => item.cover).filter((src) => src && !SKIP_THUMB.has(src));
  const rest = samples.flatMap((item) => item.images || []).filter((src) => src && !SKIP_THUMB.has(src) && !covers.includes(src));
  return [...covers, ...rest];
}
function legacyPool(item = {}) {
  const hay = `${item.slug || ""} ${item.title || ""} ${item.seoKeyword || ""} ${item.group || ""}`.toLowerCase();
  const tanOrdered = orderedPhotos(tan);
  const nhatOrdered = orderedPhotos(nhat);
  if (/tân cổ|cổ điển|mansard/.test(hay) || item.group === "tan-co-dien") return tanOrdered;
  if (/mái nhật|mai nhat/.test(hay)) return nhatOrdered;
  return [...tanOrdered.slice(0, 13), ...nhatOrdered.slice(0, 13), ...tanOrdered.slice(13), ...nhatOrdered.slice(13)];
}
function legacyCover(item = {}) {
  const url = String(item.image || "");
  if (url.startsWith("/mau-nha/nhat/") || url.startsWith("/mau-nha/tan/")) return url;
  if (/supabase\.co|r2\.dev|cloudflarestorage/i.test(url)) return url;
  const pool = legacyPool(item);
  let h = 0;
  for (const ch of String(item.slug || item.title || "")) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return pool[h % pool.length];
}
function wordsOf(sentence) {
  return sentence
    .toLowerCase()
    .replace(/[.,;:!?“”"']/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2);
}
function similarSentence(a, b) {
  const left = wordsOf(a);
  const right = wordsOf(b);
  if (left.length < 6 || right.length < 6) return false;
  const setB = new Set(right);
  let inter = 0;
  for (const word of new Set(left)) if (setB.has(word)) inter += 1;
  const shorter = Math.min(new Set(left).size, setB.size);
  return inter / shorter >= 0.78;
}
function faqPairs(html) {
  const faqAt = html.indexOf('id="faq"');
  const faqHtml = faqAt === -1 ? "" : html.slice(faqAt);
  return [...faqHtml.matchAll(/<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)].map((match) => ({
    q: match[1].replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"'),
    a: match[2].replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"'),
  }));
}
function uniquifyFaq(answer, priorText, kw) {
  return String(answer)
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean)
    .map((sentence) => {
      if (sentence.split(/\s+/).length >= 8 && priorText.includes(sentence)) {
        const core = sentence.replace(/[.!?]+$/, "");
        const lead = core.charAt(0).toLowerCase() + core.slice(1);
        return `Khi làm ${kw}, ${lead}.`;
      }
      return sentence;
    })
    .join(" ");
}
function cleanParagraph(text, seen) {
  const sentences = String(text)
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
  const kept = [];
  for (const sentence of sentences) {
    if (FILLER.has(sentence)) continue;
    const key = sentence.toLowerCase();
    if (sentence.split(/\s+/).length >= 8 && seen.exact.has(key)) continue;
    if (sentence.split(/\s+/).length >= 8 && seen.kept.some((prev) => similarSentence(prev, sentence))) continue;
    if (sentence.split(/\s+/).length >= 8) seen.exact.add(key);
    seen.kept.push(sentence);
    kept.push(sentence);
  }
  return kept.join(" ");
}
function altFor(item, index, src = "") {
  const kw = item.phrase;
  if (src.includes("noi-that-phong-cach-nhat")) return `${kw} — phòng ngủ phong cách nhật`;
  if (src.includes("thi-cong-noi-that-nha-pho-1")) return `${kw} — tủ và sảnh cầu thang`;
  if (src.includes("xay-nha-ong-tphcm-4")) return `${kw} — cầu thang và tường gạch phần thô`;
  if (src.includes("thi-cong-nha-pho-tphcm-3")) return `${kw} — lưới thép sàn trước khi đổ bê tông`;
  if (src.includes("ke-tivi")) return `${kw} — kệ tivi phòng khách`;
  const kitchen = [`${kw} — tủ bếp gỗ và mặt đá`, `${kw} — hệ tủ trên và tủ dưới`, `${kw} — khu nấu và bàn ăn`, `${kw} — tủ bếp sau khi lắp`, `${kw} — khoang bồn và bếp nấu`];
  const living = [`${kw} — phòng khách nhà phố`, `${kw} — sofa và lối đi tầng trệt`, `${kw} — kệ tivi và khoảng sinh hoạt`, `${kw} — ánh sáng phòng khách`, `${kw} — góc tiếp khách`];
  const interior = [`${kw} — phòng khách nội thất`, `${kw} — không gian căn hộ`, `${kw} — tủ và kệ hoàn thiện`, `${kw} — ánh sáng phòng khách`, `${kw} — chi tiết gỗ nội thất`];
  const nhat = [`${kw} — mặt tiền mái nhật`, `${kw} — mái dốc và hiên`, `${kw} — nhà mẫu mái nhật`, `${kw} — khoảng sân trước nhà`, `${kw} — tỷ lệ mái thấp`];
  const tan = [`${kw} — mặt tiền tân cổ điển`, `${kw} — phào chỉ và cột`, `${kw} — biệt thự sân trước`, `${kw} — ban công cổ điển`, `${kw} — chi tiết mặt đứng`];
  const repair = [`${kw} — mặt tiền nhà đang sửa`, `${kw} — nhà cũ trước khi cải tạo`, `${kw} — mặt đứng cần gia cố`, `${kw} — hiện trạng nhà phố`, `${kw} — khoảng cửa và tường cũ`];
  const rough = [`${kw} — khung nhà đang thi công`, `${kw} — phần thô nhà phố`, `${kw} — cột và sàn bê tông`, `${kw} — công trình đang xây`, `${kw} — mặt đứng phần thô`];
  const facade = [`${kw} — mặt tiền nhà phố`, `${kw} — nhà mẫu sau hoàn thiện`, `${kw} — khoảng lùi và cửa`, `${kw} — tầng trệt nhà ống`, `${kw} — mặt đứng công trình`];
  const kind = topicKind(item);
  const pool = kind === "kitchen" ? kitchen : kind === "living" ? living : kind === "interior" || kind === "interior-nhat" ? interior : kind === "nhat" ? nhat : kind === "tan" ? tan : kind === "repair" ? repair : kind === "rough" ? rough : facade;
  return pool[index % pool.length];
}
function writeJson(url, data) {
  const body = JSON.stringify(data);
  for (let attempt = 0; attempt < 6; attempt += 1) {
    try {
      writeFileSync(url, body);
      return;
    } catch (error) {
      if (attempt === 5) throw error;
    }
  }
}
function countPhrase(text, needle) {
  const h = String(text).toLowerCase();
  const n = String(needle).toLowerCase();
  let c = 0;
  let i = 0;
  while (n && (i = h.indexOf(n, i)) !== -1) {
    c += 1;
    i += n.length;
  }
  return c;
}

function buildHtml(item, copy, related, images, note) {
  const kw = item.phrase;
  const [r1, r2] = related;
  const seen = { exact: new Set(), kept: [] };
  const sections = note.sections;
  const toc = sections.map((s) => `<p><a href="#${s.id}">${esc(s.h)}</a></p>`).join("");
  const blocks = [
    `<p><strong>${esc(kw)}</strong> — ${esc(cleanParagraph(copy.lead, seen) || copy.lead)}</p>`,
    `<p>${esc(cleanParagraph(copy.gist, seen) || copy.gist)}</p>`,
    `<nav class="toc" aria-label="Mục lục"><p>Mục lục</p>${toc}</nav>`,
  ];
  sections.forEach((section, si) => {
    blocks.push(`<h2 id="${section.id}">${esc(section.h)}</h2>`);
    section.paras.forEach((p, pi) => {
      const cleaned = p.includes("<a ") ? p : cleanParagraph(p, seen);
      if (!cleaned) return;
      blocks.push(`<p>${p.includes("<a ") ? p : esc(cleaned)}</p>`);
      if (pi === 0 && si < images.body.length) {
        blocks.push(`<p><img src="${images.body[si]}" alt="${esc(altFor(item, si, images.body[si]))}" /></p>`);
      }
    });
  });
  blocks.push(`<h2 id="faq">Câu hỏi thường gặp về ${esc(kw)}</h2>`);
  blocks.push(`<h3>${esc(copy.faq[0])}</h3>`);
  const prior = stripHtml(blocks.join("\n"));
  const faq1 = uniquifyFaq(copy.faq[1], prior, kw);
  let faq2Source = note.faq2q === copy.faq[0] ? (note.more[0] || note.faq2a) : note.faq2a;
  if (faq2Source.startsWith(copy.faq[1])) faq2Source = faq2Source.slice(copy.faq[1].length).trim() || faq2Source;
  const faq2 = uniquifyFaq(faq2Source, `${prior} ${faq1}`, kw);
  blocks.push(`<p>${esc(faq1)}</p>`);
  const faq2q = note.faq2q === copy.faq[0] ? `Khi làm ${kw}, việc nào cần chốt trước?` : note.faq2q;
  blocks.push(`<h3>${esc(faq2q)}</h3>`);
  blocks.push(`<p>${esc(faq2)}</p>`);
  blocks.push(
    `<p>Với ${esc(kw)}, đọc thêm <a href="${`/${r1.slug}`}">${esc(r1.phrase)}</a> và <a href="${`/${r2.slug}`}">${esc(r2.phrase)}</a>. Đối chiếu <a href="/bao-gia">báo giá</a>, xem <a href="/mau-nha">mẫu nhà</a> hoặc đặt lịch tại <a href="/lien-he">liên hệ</a>. Thủ tục hành chính xem tại <a href="https://dichvucong.gov.vn/">Cổng Dịch vụ công Quốc gia</a>.</p>`,
  );
  let html = blocks.join("\n");
  html = tune(html, kw, note, item.slug);
  return html;
}

function tune(html, kw, note, slug) {
  let out = html;
  for (let n = 0; n < 60; n += 1) {
    const text = stripHtml(out);
    const words = text.split(" ").filter(Boolean).length;
    const hits = countPhrase(text, kw);
    const density = words ? (hits / words) * 100 : 0;
    if (density >= 1.05 && density <= 1.45 && words >= 2000) break;
    if (density > 1.45) {
      const lower = out.toLowerCase();
      const needle = kw.toLowerCase();
      let last = -1;
      let search = 0;
      const guard = out.indexOf('id="faq"');
      while (needle) {
        const at = lower.indexOf(needle, search);
        if (at === -1) break;
        const before = out.lastIndexOf("<", at);
        const after = out.lastIndexOf(">", at);
        if (!(before > after) && at > 400 && (guard === -1 || at < guard)) last = at;
        search = at + needle.length;
      }
      if (last === -1) break;
      out = `${out.slice(0, last)}${note.alias}${out.slice(last + kw.length)}`;
      continue;
    }
    if (density < 1.05 || words < 2000) {
      const extras = [...(DENSITY[slug] || []), ...(note.more || [])];
      const extra = extras[n];
      if (!extra) break;
      if (stripHtml(out).toLowerCase().includes(extra.toLowerCase())) continue;
      const pad = `<p>${esc(extra)}</p>`;
      const heads = [...out.matchAll(/<h2 id="(?!faq")[^"]*"/g)];
      const slot = heads.length ? heads[(n + 1) % heads.length].index : out.indexOf('<h2 id="faq"');
      out = slot === -1 ? out + pad : `${out.slice(0, slot)}${pad}\n${out.slice(slot)}`;
    }
  }
  return out;
}

const frozenNews = news.map((post) => (NEW_SLUGS.has(post.keywordSlug) ? post : { ...post, image: post.image?.startsWith("/mau-nha/") ? post.image : legacyCover(post) }));
const seenPara = new Map();
const reports = [];

for (let i = 0; i < NEW_ITEMS.length; i += 1) {
  const item = NEW_ITEMS[i];
  const copy = COPY_BATCH4[item.slug];
  const note = NOTES[item.slug];
  if (!note) throw new Error(`Thiếu nội dung dài cho ${item.slug}`);
  const related = relatedOf(item);
  const images = pickImages(item, i);
  const html = buildHtml(item, copy, related, images, note);
  const title = titleOf(item.phrase);
  const desc = descOf(item.phrase, copy.lead);
  const post = {
    slug: item.slug,
    keywordSlug: item.slug,
    source: "keyword",
    group: item.group,
    title,
    image: images.cover,
    imageAlt: item.phrase,
    date: news.find((p) => p.keywordSlug === item.slug)?.date || "23/12/2026",
    html,
    gallery: images.body,
    seoKeyword: item.phrase,
    seoKeywords: related.map((k) => k.phrase).join(", "),
    seoTitle: title,
    seoDesc: desc,
    desc,
    faqs: faqPairs(html),
  };
  const report = analyzeRankMath(post);
  const failed = [];
  for (const g of report.groups) {
    for (const check of g.items) {
      if (check.warn) failed.push(check.text);
      else if (check.partial == null && !check.ok) failed.push(check.text);
    }
  }
  if (report.words < 2000) failed.push(`bài ngắn ${report.words} từ`);
  if (report.density < 1 || report.density > 1.5) failed.push(`density ${report.density.toFixed(2)}`);
  const text = stripHtml(html).toLowerCase();
  for (const rel of related) {
    if (!text.includes(rel.phrase.toLowerCase())) failed.push(`thiếu từ phụ ${rel.phrase}`);
  }
  const long = html.split(/<\/p>/i).map((p) => stripHtml(p)).filter((p) => p.split(" ").filter(Boolean).length > 120);
  if (long.length) failed.push(`đoạn dài: ${long[0].slice(0, 80)}`);
  const paras = html.split(/<\/p>/i).map((p) => stripHtml(p)).filter((p) => p.split(" ").length >= 25);
  for (const p of paras) {
    if (seenPara.has(p)) failed.push(`đoạn trùng với ${seenPara.get(p)}: ${p.slice(0, 140)}`);
    else seenPara.set(p, item.slug);
  }
  if (failed.length) throw new Error(`${item.slug} (${report.words} từ, ${report.density.toFixed(2)}%, ${report.score}): ${failed.join(" | ")}`);
  articles[item.slug] = html;
  const idx = frozenNews.findIndex((p) => p.keywordSlug === item.slug);
  if (idx === -1) frozenNews.push(post);
  else frozenNews[idx] = { ...frozenNews[idx], ...post };
  reports.push({ slug: item.slug, words: report.words, density: Number(report.density.toFixed(2)), score: report.score, image: images.cover });
}

if (!process.argv.includes("--dry")) {
  writeJson(articlesUrl, articles);
  writeJson(newsUrl, frozenNews);
}
const words = reports.map((r) => r.words);
console.log({
  posts: reports.length,
  minWords: Math.min(...words),
  maxWords: Math.max(...words),
  minScore: Math.min(...reports.map((r) => r.score)),
  covers: new Set(reports.map((r) => r.image)).size,
});
for (const row of reports) console.log(`${row.score} ${row.words} ${row.density}% ${row.image} ${row.slug}`);
