// Supabase Edge Function: generate-study
// 把用户上传的 PDF / Word 文本交给服务端配置的模型，生成结构化题库 Pack。
//
// 部署前在 Supabase Dashboard → Edge Functions → Secrets 配置：
//   LLM_API_KEY       必填，模型 API Key（如 DeepSeek）
//   LLM_BASE_URL      可选，默认 https://api.deepseek.com/v1
//   LLM_MODEL         可选，默认 deepseek-chat；智谱免费档建议 glm-4.7-flash
//                     429 限流时会自动降级到 glm-4-flash / glm-4-flash-250414
//   SUPABASE_ANON_KEY 可选，用于校验前端 publishable key
// 前端调用：POST /functions/v1/generate-study
//   apikey: <publishable key>（新版网关要求 publishable key 放 apikey 头，不要放 Authorization）
//   { text, title?, lang?, count? }

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const MAX_TEXT = 60000;
const ALLOWED_ORIGINS = [
  "https://milo-f1.github.io",
  "http://localhost",
  "http://127.0.0.1",
];

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, "Content-Type": "application/json; charset=utf-8" },
  });
}

function fail(code: string, message: string, status: number) {
  return json({ ok: false, code, error: message }, status);
}

function extractJSON(raw: string): any {
  let s = (raw || "").trim();
  const fence = s.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) s = fence[1].trim();
  const a = s.indexOf("{");
  const b = s.lastIndexOf("}");
  if (a < 0 || b <= a) throw new Error("模型未返回 JSON 对象");
  return JSON.parse(s.slice(a, b + 1));
}

function normalizePack(obj: any, title: string, count: number) {
  const subjects = Array.isArray(obj.subjects) ? obj.subjects : [];
  const questions = Array.isArray(obj.questions) ? obj.questions : [];
  const revision = obj.revision && typeof obj.revision === "object" ? obj.revision : {};
  if (!subjects.length && !questions.length) throw new Error("材料内容不足，未能生成考点或题目");

  const subKeys: string[] = [];
  const normSubjects = subjects.slice(0, 12).map((s: any, i: number) => {
    const key = String(s.key || `s${i + 1}`).replace(/[^a-zA-Z0-9_-]/g, "") || `s${i + 1}`;
    subKeys.push(key);
    return {
      key,
      zh: String(s.zh || s.name || `主题 ${i + 1}`),
      en: String(s.en || s.zh || s.name || `Topic ${i + 1}`),
      code: String(s.code || "AI 生成"),
      color: ["#FF6F9C", "#FFC93C", "#5BC8BE", "#A78BFA"][i % 4],
      exam: {
        zh: String(s.exam?.zh || "根据上传材料整理的考点与练习"),
        en: String(s.exam?.en || "Generated from your uploaded material"),
      },
      points: (Array.isArray(s.points) ? s.points : []).slice(0, 20).map((p: any) =>
        typeof p === "string"
          ? { zh: p, en: p }
          : { zh: String(p.zh || p.en || ""), en: String(p.en || p.zh || "") }
      ),
    };
  });

  const fallbackSubject = subKeys[0] || "s1";
  let qid = 0;
  const normQuestions = questions.slice(0, Math.max(3, Math.min(30, count))).map((q: any) => {
    const type = ["mcq", "input", "write"].includes(q.type) ? q.type : "write";
    const s = subKeys.includes(String(q.s)) ? String(q.s) : fallbackSubject;
    const zh = q.zh && typeof q.zh === "object" ? q.zh : {};
    const en = q.en && typeof q.en === "object" ? q.en : {};
    const item: any = {
      id: String(q.id || `ai_${Date.now().toString(36)}_${++qid}`),
      s,
      type,
      src: String(q.src || "AI 生成"),
      zh: {
        q: String(zh.q || en.q || ""),
        e: String(zh.e || en.e || "见材料相关段落"),
      },
      en: {
        q: String(en.q || zh.q || ""),
        e: String(en.e || zh.e || "See the source material"),
      },
    };
    if (type === "mcq") {
      const oZh = Array.isArray(zh.o) ? zh.o.map(String) : [];
      const oEn = Array.isArray(en.o) ? en.o.map(String) : oZh;
      item.zh.o = oZh.slice(0, 5);
      item.en.o = oEn.slice(0, 5);
      const a = Number(q.a);
      item.a = Number.isInteger(a) && a >= 0 && a < item.zh.o.length ? a : 0;
    } else if (type === "input") {
      const ans = Array.isArray(q.ans) ? q.ans.map(String) : [];
      const main = String(ans[0] || zh.e || "");
      item.ans = ans.length ? ans : [main];
      item.zh.e = main;
    } else {
      item.min = Number(q.min) || 20;
      item.max = Number(q.max) || 120;
      item.zh.rubric = Array.isArray(zh.rubric) ? zh.rubric.map(String) : [];
      item.en.rubric = Array.isArray(en.rubric) ? en.rubric.map(String) : item.zh.rubric;
    }
    return item;
  }).filter((q: any) => q.zh.q);

  const normRevision: Record<string, any[]> = {};
  subKeys.forEach((k) => {
    const secs = Array.isArray(revision[k]) ? revision[k] : [];
    normRevision[k] = secs.slice(0, 10).map((sec: any) => ({
      h: {
        zh: String(sec?.h?.zh || sec?.h?.en || "复习要点"),
        en: String(sec?.h?.en || sec?.h?.zh || "Revision notes"),
      },
      items: (Array.isArray(sec?.items) ? sec.items : []).slice(0, 20).map((it: any) =>
        typeof it === "string"
          ? { zh: it, en: it }
          : { zh: String(it?.zh || it?.en || ""), en: String(it?.en || it?.zh || "") }
      ),
    }));
  });

  return {
    id: `ai_${Date.now().toString(36)}`,
    title: String(title || obj.title || "我的复习材料").slice(0, 60),
    description: String(obj.description || "由上传材料 AI 自动生成"),
    examMins: Number(obj.examMins) || 45,
    source: "AI 生成",
    subjects: normSubjects,
    revision: normRevision,
    passages: {},
    questions: normQuestions,
  };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return fail("method_not_allowed", "Only POST is allowed", 405);

  const origin = req.headers.get("origin") || "";
  if (origin && !ALLOWED_ORIGINS.some((o) => origin === o || origin.startsWith(o + ":"))) {
    return fail("origin_blocked", "Origin not allowed", 403);
  }

  const apiHeader = req.headers.get("apikey") || "";
  const auth = req.headers.get("authorization") || "";
  const bearer = auth.toLowerCase().startsWith("bearer ") ? auth.slice(7).trim() : "";
  const presented = apiHeader || bearer;
  const expected = Deno.env.get("SUPABASE_ANON_KEY") || Deno.env.get("SUPABASE_PUBLISHABLE_KEY");
  if (!presented || (expected && presented !== expected)) {
    return fail("unauthorized", "Missing or invalid client key", 401);
  }

  const apiKey = Deno.env.get("LLM_API_KEY") || Deno.env.get("DEEPSEEK_API_KEY");
  if (!apiKey) return fail("llm_not_configured", "服务端尚未配置 LLM_API_KEY", 503);

  let body: any;
  try {
    body = await req.json();
  } catch {
    return fail("bad_request", "Invalid JSON body", 400);
  }
  const text = String(body.text || "").trim();
  if (text.length < 40) return fail("text_too_short", "提取到的文字太少，请检查文件内容", 400);
  if (text.length > MAX_TEXT) return fail("text_too_long", `材料过长，请控制在 ${MAX_TEXT} 字以内`, 413);

  const title = String(body.title || "我的复习材料").slice(0, 60);
  const lang = body.lang === "en" ? "English" : "中文";
  const count = Math.max(3, Math.min(24, Number(body.count) || 10));
  const isWork = body.mode === "work";

  const system = [
    isWork
      ? "你是严谨的工作资料整理与测评命题助手。只依据用户提供的 SOP / 培训手册 / 业务制度 / 项目文档生成内容，不得编造材料之外的事实。"
      : "你是严谨的学习资料整理与命题助手。只依据用户提供的材料生成内容，不得编造材料之外的事实。",
    "输出必须是单个合法 JSON 对象，不要使用 Markdown 代码块，不要附加解释。",
    "结构：",
    '{ "title": string, "description": string, "examMins": number,',
    '  "subjects": [{ "key": "s1", "zh": "主题名", "en": "Topic", "code": "自定义", "exam": {"zh":"","en":""},',
    '     "points": [{"zh":"考点","en":"Point"}] }],',
    '  "revision": { "s1": [{ "h": {"zh":"小节","en":"Section"}, "items": [{"zh":"要点","en":"Point"}] }] },',
    '  "questions": [{ "id":"q1", "s":"s1", "type":"mcq|input|write",',
    '    "zh": {"q":"题干","o":["A项","B项","C项","D项"],"e":"解析","rubric":["要点"]},',
    '    "en": {"q":"Question","o":["..."],"e":"Explanation","rubric":["..."]},',
    '    "a": 0, "ans": ["标准答案"], "min": 20, "max": 120 }] }',
    `要求：输出 ${lang}；subjects 2-6 个；每个 subject ${isWork ? "3-8 个工作要点 / 操作步骤" : "3-8 个考点"}；revision 每科 1-4 节；questions 约 ${count} 题，混合选择/填空/${isWork ? "案例简答" : "简答"}，客观题必须有明确唯一答案，mcq 的 a 为选项下标，input 的 ans 为可接受答案数组；en 字段尽量给出英文对应，材料为中文时可填与 zh 相同。`,
  ].join("\n");

  const base = (Deno.env.get("LLM_BASE_URL") || "https://api.deepseek.com/v1").replace(/\/$/, "");
  const primaryModel = Deno.env.get("LLM_MODEL") || "deepseek-chat";
  const isZhipu = /bigmodel\.cn|z\.ai/i.test(base);
  // 智谱免费档 glm-4.7-flash 限流很严（实测约 1–3 次/分），429 时自动降级到非思考、更稳的 glm-4-flash
  const models = isZhipu
    ? [primaryModel, "glm-4-flash", "glm-4-flash-250414"].filter((m, i, a) => !!m && a.indexOf(m) === i)
    : [primaryModel];
  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

  const messages = [
    { role: "system", content: system },
    { role: "user", content: `材料标题：${title}\n\n材料正文：\n${text}` },
  ];
  const callLLM = (model: string, opts: { thinkingOff: boolean; jsonFormat: boolean }) => {
    const payload: Record<string, unknown> = {
      model,
      temperature: 0.3,
      max_tokens: 8192,
      messages,
    };
    if (opts.jsonFormat) payload.response_format = { type: "json_object" };
    // GLM-4.7-Flash 等思考模型：关闭 thinking，避免推理占满输出额度只返回思考内容
    if (opts.thinkingOff) payload.thinking = { type: "disabled" };
    return fetch(`${base}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  };

  let upstream: Response | undefined;
  let lastErr = "";
  let lastStatus = 0;
  let usedModel = primaryModel;
  let tried429 = 0;

  outer:
  for (let mi = 0; mi < models.length; mi++) {
    const model = models[mi];
    usedModel = model;
    // 只有智谱思考模型需要 thinking:disabled，glm-4-flash 传这个参数会 400
    let thinkingOff = isZhipu && /4\.7-flash|4\.5-flash|z1-flash|thinking-flash/i.test(model);
    let jsonFormat = true;
    for (let attempt = 0; attempt < 3; attempt++) {
      // 429 后做退避等待；换模型时给限流窗口一点恢复时间
      const waitMs = attempt === 0 ? (mi > 0 ? 1200 : 0) : lastStatus === 429 ? (mi === 0 ? 4500 : 2500) : 0;
      if (waitMs) await sleep(waitMs);
      try {
        upstream = await callLLM(model, { thinkingOff, jsonFormat });
      } catch (e) {
        return fail("llm_unreachable", `模型服务连接失败：${String(e)}`, 502);
      }
      if (upstream.ok) break outer;
      lastStatus = upstream.status;
      const t = await upstream.text();
      lastErr = `模型 ${model} 返回 ${upstream.status}：${t.slice(0, 200)}`;
      if (upstream.status === 429) {
        tried429++;
        continue;
      }
      if (upstream.status === 400) {
        // 服务端不认识 thinking 或 response_format 时逐项去掉重试
        if (thinkingOff) { thinkingOff = false; continue; }
        if (jsonFormat) { jsonFormat = false; continue; }
      }
      break outer;
    }
  }

  if (!upstream || !upstream.ok) {
    if (tried429 > 0 && lastStatus === 429) {
      return fail("quota_rate_limited", "模型免费额度正在限流（429），请等 10–20 秒再试一次", 429);
    }
    return fail("llm_error", lastErr || `模型服务返回 ${lastStatus}`, 502);
  }

  try {
    const data = await upstream.json();
    const msg = data?.choices?.[0]?.message || {};
    const content = msg.content || "";
    let obj: any;
    try {
      obj = extractJSON(content);
    } catch (e) {
      // 部分模型（带思考过程的）会把草稿放进 reasoning_content，最后兜底再试一次
      const rc = msg.reasoning_content || "";
      if (rc) obj = extractJSON(rc); else throw e;
    }
    const pack = normalizePack(obj, title, count);
    console.log("[generate-study] succeeded with", usedModel);
    return json({ ok: true, pack });
  } catch (e) {
    return fail("parse_error", `生成结果解析失败：${String(e)}`, 502);
  }
});
