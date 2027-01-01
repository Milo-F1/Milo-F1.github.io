/* 养植物页中文词典 */
window.__i18n = window.__i18n || {};
window.__i18n["plant"] = {
  "Plant · Milooooooooos": "养植物 · Milooooooooos 小站",
  "Your plant": "你的植物",
  "One plant per account. Water it, give it light, feed it — it grows while you're away, and wilts if you forget.": "每个账号一株植物。浇水、补光、施肥——你不在时它也会长大，忘了照顾就会枯萎。",
  "Seed": "种子", "Sprout": "发芽", "Seedling": "幼苗", "Young plant": "小植株",
  "Growing": "生长中", "Mature": "成熟", "Flowering": "开花",
  "Water": "水分", "Sunlight": "光照", "Feed": "施肥", "Start over": "重新种",
  "Light": "光照", "Nutrients": "养分", "Food": "养分", "Health": "健康",
  "💧 Water": "💧 浇水", "☀️ Sunlight": "☀️ 补光", "🌱 Feed": "🌱 施肥", "↺ Start over": "↺ 重新种",
  "no flowers yet": "还没开花",
  "Not signed in — your plant is saved in this browser.": "未登录——植物保存在这个浏览器里。",
  "Not signed in — your plant is saved in this browser only.": "未登录——植物只保存在这个浏览器里。",
  "Email me a code": "发验证码给我",
  "Create": "注册",
  "Sending…": "发送中…",
  "Check your email for the link.": "登录链接已发到邮箱，请查收。",
  "Start a new seed? The current plant is lost.": "重新种一颗种子？当前的植物会消失。",
  "plant": "植物"
};
window.__i18nRules = window.__i18nRules || {};
window.__i18nRules["plant"] = [
  ["^Growth (\\d+)% · just planted$", "生长 $1% · 刚种下"],
  ["^Growth (\\d+)% · no flowers yet$", "生长 $1% · 还没开花"],
  ["^Growth (\\d+)% · (\\d+) flowers$", "生长 $1% · $2 朵花"],
  ["^Growth (\\d+)% · (\\d+) flower$", "生长 $1% · $2 朵花"],
  ["^Signed in as (.+) — this plant follows your account\\.$", "已登录：$1 —— 这株植物跟着你的账号。"]
];