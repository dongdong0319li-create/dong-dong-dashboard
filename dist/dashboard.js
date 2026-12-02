const brandNames = {in:"入屋 In House", pagi:"Pagi", kolink:"Kolink Chat"};
const statusNames = {done:"已完成", planned:"待確認"};
const publicationTargets = {"2026-11": {in:8, pagi:7, kolink:6}};
const publicationNames = {posted:"已刊登", ready:"已排程", pending:"待確認"};
const instagramAccounts = {in:"inhouse.com.hk", pagi:"pagi.institute", kolink:"getkolinkchat"};
let posts = window.posts;
const get = id => document.getElementById(id);
const month = get("month");
const brand = get("brand");
const status = get("status");
const publication = get("publication");
const search = get("search");
const monthName = value => value.replace("-"," 年 ").replace(/ 0/," ") + " 月";
const addOptions = (select, values) => {
  for (const [value, label] of values) select.add(new Option(label,value));
};
function updateMonths() {
  const selected = month.value;
  const available = [...new Set(posts.map(post => post.month))].sort().reverse();
  month.replaceChildren();
  addOptions(month, available.map(value => [value,monthName(value)]));
  const current = new Intl.DateTimeFormat("sv-SE", {timeZone:"Asia/Taipei",year:"numeric",month:"2-digit"}).format(new Date());
  if (available.includes(selected)) month.value = selected;
  else if (available.includes(current)) month.value = current;
}
updateMonths();
addOptions(brand, Object.entries(brandNames));
addOptions(status, Object.entries(statusNames));
addOptions(publication, Object.entries(publicationNames));

function card(container, label, value, detail) {
  const element = document.createElement("div");
  element.className = "card";
  const text = document.createElement("span");
  text.textContent = label;
  const number = document.createElement("strong");
  number.textContent = value;
  element.append(text, number);
  if (detail) {
    const caption = document.createElement("span");
    caption.textContent = detail;
    element.append(caption);
  }
  container.append(element);
  return element;
}
const isDone = post => ["done", "ready"].includes(post.designStatus);
const isPosted = post => isDone(post) && post.publicationStatus === "posted";
const isReady = post => isDone(post) && !isPosted(post);
const deliveryStatus = post => isPosted(post) ? "posted" : isReady(post) ? "ready" : "pending";

const instagramDialog = get("ig-dialog");
const instagramFrame = get("ig-frame");
instagramDialog.addEventListener("close", () => instagramFrame.replaceChildren());

function openInstagramPreview(post) {
  const match = /^https:\/\/(?:www\.)?instagram\.com\/(p|reel)\/([A-Za-z0-9_-]+)\/?(?:[?#].*)?$/.exec(post.permalink ?? "");
  const profile = "https://www.instagram.com/" + instagramAccounts[post.brand] + "/";
  const link = get("ig-link");
  get("ig-title").textContent = post.topic;
  instagramFrame.replaceChildren();
  if (match) {
    const permalink = "https://www.instagram.com/" + match[1] + "/" + match[2] + "/";
    const frame = document.createElement("iframe");
    frame.src = permalink + "embed/";
    frame.title = "Instagram 預覽：" + post.topic;
    instagramFrame.append(frame);
    link.href = permalink;
    link.textContent = "在 Instagram 開啟貼文";
    get("ig-help").textContent = "";
  } else {
    link.href = profile;
    link.textContent = "查看 @" + instagramAccounts[post.brand];
    get("ig-help").textContent = "待補這則貼文的 Instagram 連結。";
  }
  instagramDialog.showModal();
}

function render() {
  const monthly = posts.filter(post => post.month === month.value);
  const scoped = monthly.filter(post => !brand.value || post.brand === brand.value);
  get("period").textContent = monthName(month.value);
  const summary = get("summary");
  summary.replaceChildren();
  card(summary,"本月內容",scoped.length);
  card(summary,"已排程",scoped.filter(isReady).length);
  card(summary,"已刊登",scoped.filter(isPosted).length);
  const completed = scoped.filter(isPosted).length;
  const percent = scoped.length ? Math.round(100 * completed / scoped.length) : 0;
  get("ring").style.setProperty("--share", percent + "%");
  get("percent").textContent = percent + "%";
  get("ring-detail").textContent = completed + " / " + scoped.length + " 則已刊登";
  const brands = get("brands");
  brands.replaceChildren();
  for (const [id,label] of Object.entries(brandNames)) {
    const items = monthly.filter(post => post.brand === id);
    const posted = items.filter(isPosted).length;
    const ready = items.filter(isReady).length;
    const target = publicationTargets[month.value]?.[id] ?? items.length;
    const element = card(brands,label,posted + " 則已刊登 / " + target);
    const progress = document.createElement("progress");
    progress.max = target || 1;
    progress.value = posted;
    progress.setAttribute("aria-label", label + " 刊登進度");
    element.append(progress);
    const note = document.createElement("span");
    note.textContent = ready + " 則已排程";
    element.append(note);
  }
  const query = search.value.trim().toLowerCase();
  const visible = scoped.filter(post =>
    (!status.value || (isDone(post) ? "done" : "planned") === status.value) &&
    (!publication.value || deliveryStatus(post) === publication.value) &&
    [post.topic,...(post.aliases ?? [])].some(value => value.toLowerCase().includes(query))
  ).sort((a,b) => (a.scheduled || "9999").localeCompare(b.scheduled || "9999"));
  const rows = get("rows");
  rows.replaceChildren();
  for (const post of visible) {
    const row = rows.insertRow();
    for (const value of [post.topic,brandNames[post.brand],post.format,post.scheduled]) {
      row.insertCell().textContent = value || "—";
    }
    const design = document.createElement("span");
    const designStatus = isDone(post) ? "done" : "planned";
    design.className = "badge " + designStatus;
    design.textContent = statusNames[designStatus];
    row.insertCell().append(design);
    const posted = document.createElement("span");
    posted.className = "badge " + (isPosted(post) ? "published" : deliveryStatus(post) === "ready" ? "ready" : "planned");
    posted.textContent = publicationNames[deliveryStatus(post)];
    const publicationCell = row.insertCell();
    const publicationContent = document.createElement("div");
    publicationContent.className = "publication-cell";
    publicationContent.append(posted);
    if (isPosted(post)) {
      const preview = document.createElement("button");
      preview.type = "button";
      preview.className = "ig-preview";
      preview.textContent = "IG 預覽";
      preview.setAttribute("aria-label", "Instagram 預覽：" + post.topic);
      preview.addEventListener("click", () => openInstagramPreview(post));
      publicationContent.append(preview);
    }
    publicationCell.append(publicationContent);
    row.insertCell().textContent = post.publishedAt
      ? new Intl.DateTimeFormat("sv-SE", {timeZone:"Asia/Taipei"}).format(new Date(post.publishedAt))
      : "—";
  }
  get("count").textContent = visible.length ? "顯示 " + visible.length + " 則貼文" : "沒有符合條件的貼文";
}
for (const filter of [month,brand,status,publication,search]) filter.addEventListener("input",render);
render();

let snapshot = JSON.stringify(posts);
function sync() {
  const script = document.createElement("script");
  script.src = "posts.js?v=" + Date.now();
  script.onload = () => {
    const next = JSON.stringify(window.posts);
    if (next !== snapshot) {
      snapshot = next;
      posts = window.posts;
      updateMonths();
      render();
    }
    get("sync").textContent = "已同步 " + new Date().toLocaleTimeString("zh-TW", {hour12:false});
    script.remove();
    setTimeout(sync, 5000);
  };
  script.onerror = () => {
    get("sync").textContent = "同步失敗 · 正在重試";
    script.remove();
    setTimeout(sync, 5000);
  };
  document.head.append(script);
}
setTimeout(sync, 5000);
