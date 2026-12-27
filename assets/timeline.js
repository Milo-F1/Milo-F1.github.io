/* ============================================================
   建站手记 · 真实节点数据 + 筛选交互
   来源：dsh session.v4.jsonl（555 条用户消息）+ WorkBuddy 工作日志
   敏感信息已脱敏，不含口令与 token
   ============================================================ */
(function () {
  "use strict";

  var CAT = { tools:"工具站", mochi:"桌宠 Mochi", game:"游戏", community:"账号与社区", style:"视觉与重构", ops:"上线与运维" };

  var PHASES = [
    { id:"p1", no:"01", title:"起步：先让一个工具能用", date:"12/01", note:"从自动点击脚本转念做个人站，当晚上线第一版。", nodes:[
      ["12/01 20:36","tools","DSH","从自动刷 IXL 到「做个个性网站」","用户先要自动点击程序，20:42 转向「做个有实用功能的个性网站」，项目起点由此确立。"],
      ["12/01 20:42","tools","DSH","学习仪表盘 v0 跑起来","今日 / 计时 / 错题 / 统计 / 设置五个页；计时切后台仍按真实时间走，支持补记时间。"],
      ["12/01 20:51","tools","DSH","拍照存题、导入导出、登录与 GitHub","要求把题目拍照上传保存、JSON 迁移、邮箱登录，并问「网址能不能挂到 github.io」。"],
      ["12/01 21:04","style","DSH","照 clover-ian 搭品牌站","导航 + 大标题 + 项目卡 + 关于 + 条款/隐私；1040px、衬线标题、#06c 蓝按钮。"],
      ["12/01 21:09","style","DSH","站名定稿 Milooooooooos Website","全站英文品牌替换；名字变长后补窄屏省略号，手机导航不再撑破。"],
      ["12/01 21:42","ops","DSH","第一次真正上线","Netlify 站点默认私有导致 401，改公开并改名，7 个页面全部 200。"]
    ]},
    { id:"p2", no:"02", title:"账号体系与桌宠 Mochi", date:"12/02", note:"13 小时里做完 Supabase、宠物、桌宠 App、登录闭环，是节奏最密的一天。", nodes:[
      ["12/02 08:12","community","DSH","「朋友要用的话，加个登录吧」","提出邮箱验证码登录；免费版不能改邮件模板，最后改成点邮件链接登录。"],
      ["12/02 08:13","ops","DSH","Supabase 接上","建 milo-site 项目、study_data 表 + RLS，账号与云同步开始有落点。"],
      ["12/02 09:01","mochi","DSH","网页宠物 Mochi（11KB 纯代码）","来回走、眼珠跟鼠标、点了冒爱心、能拖，一分钟不理就睡。"],
      ["12/02 09:03","mochi","DSH","Pet Studio 独立小站","每个浏览器一只，8×4×4×4 = 512 种组合，保存后全站右下角换成自己那只。"],
      ["12/02 09:11","mochi","DSH","7 步新手引导 + Electron 桌宠","引导会「走到元素旁边 + 高亮 + 说明卡」；Electron 桌宠浮在所有窗口最上层。"],
      ["12/02 10:26","mochi","DSH","/desktop/ 产品页 + DMG","Mochi.app 打包 115MB，做了拖进 Applications 的 DMG 安装窗口。"],
      ["12/02 13:12","mochi","DSH","「磁盘损坏」其实是签名问题","改过内容后签名失效 + 隔离标记；ad-hoc 重签并把签名写进打包脚本。"],
      ["12/02 13:22","ops","DSH","检查更新 + 版本号制度","version.json 驱动，启动静默查、右键手动查；站点与 App 分开升版本。"],
      ["12/02 19:09","community","DSH","登录闭环打通：Synced 19:09","踩完表权限 401、Site URL、SMTP 连通性，最终收到邮件并看到同步成功。"],
      ["12/02 19:10","ops","DSH","/admin/ 汇总后台","用户数、同步条数、累计专注、最后同步；30 秒刷新，只返回汇总数字。"],
      ["12/02 19:16","mochi","DSH","Mochi 造型五轮返工","6 只宠物 → 手绘原图抠图 → 卡通化撤回 → 帽子错位 → 只保留 6 种对齐配饰（b8）。"],
      ["12/02 20:52","mochi","DSH","动画、跨平台与好感系统","待机/跑/飞，Windows/Linux 包，贴右边缘不出界；学习换零食，b15。"]
    ]},
    { id:"p3", no:"03", title:"从「工具页」变成「站」", date:"12/03", note:"不再把所有功能塞进主页，开始形成独立页面与菜单栏。", nodes:[
      ["12/03 08:05","mochi","DSH","备忘录与基础记事并入 Mochi","把记事能力做进桌宠，随后删掉 Pet Studio 独立站。"],
      ["12/03 08:08","style","DSH","每个功能一个单独界面","「不要一个大菜单全塞主页」，功能拆页并挂上菜单栏。"],
      ["12/03 19:43","tools","DSH","光标粒子 + 页面植物","cursor 小工具上线；植物按账号一株，会生长、缺水、开花。"],
      ["12/03 20:06","style","DSH","导航重构：Study / Play 两大区","学习 / 娱乐分区，contact 固定为 milo.shao@hotmail.com。"],
      ["12/03 21:03","tools","DSH","market 交易系统","卖家自定义商品/价格/图片，买家浏览提醒，线下成交 + 协议书防跑路。"],
      ["12/03 21:39","tools","DSH","v1.6.1：中文指南 + 后台细化","新增 /guide/ 逐功能说明，后台按商单与功能查看数据。"]
    ]},
    { id:"p4", no:"04", title:"游戏试错，随后整体迁到 GitHub", date:"12/04 – 12/06", note:"学会删掉不行的东西，也把站从 Netlify 正式迁到 GitHub Pages。", nodes:[
      ["12/04 10:25","game","DSH","Castle 2D 多人：当天做、当天删","15:13 用户一句「太垃圾了」，整目录移除，11 个页面菜单项与指南同步清掉。"],
      ["12/04 19:01","game","DSH","吃土豆 .sb3 内嵌","不装 Scratch，用 scratch-vm + scratch-render 在网页跑；修两个真 bug，v1.7.1。"],
      ["12/05 15:46","game","DSH","「皮肤买了有啥用，要有实际功能」","角色加成改为真实生效，并要求把效果写清楚。"],
      ["12/05 16:14","ops","DSH","v1.7.8 全站优化","中文说明默认展开；Supabase SDK 搬到本地；访问统计延后 1.2 秒不挡首屏。"],
      ["12/05 22:31","ops","DSH","迁站三连 → 根域名","GitHub 恢复访问 → 建仓库 → Pages 上线 → 当晚改根域名 milo-f1.github.io，v1.7.9。"],
      ["12/06 10:42","ops","DSH","后台通了、访问统计有数","admin_data 200；统计一直 0 是匿名插入权限没给，跑完授权 SQL 看到 visits:1。"],
      ["12/06 10:51","game","DSH","13 角色 13 加成，三次回滚","体型被放大 5 倍、加钱路径漏改；最终只保留速度/跳跃类，v1.7.20。"],
      ["12/06 13:49","ops","DSH","清「AI 痕迹」","Git 历史 20+ 条 Deploy 合并成 1 条 site；10 个 SQL 移出仓库；14 处中文注释改英文。"]
    ]},
    { id:"p5", no:"05", title:"社区功能与账号体系", date:"12/07 – 12/12", note:"聊天、头像、3D 打印、后台管理补齐，也埋下多层样式的第一颗种子。", nodes:[
      ["12/07 20:41","community","DSH","全网站聊天框：公共频道 + 私聊","左下悬浮气泡、未读红点，登录独立到 /login/，v1.7.24。"],
      ["12/08 22:12","community","DSH","「发送按钮点不下去」","不是按钮坏了：右下角 Mochi 窗口盖住了发送键 → 气泡整体挪左下，v1.7.31。"],
      ["12/11 22:08","community","DSH","登录后显示账号 + 精品网站菜单","Sign in 变邮箱前缀；导航加「精品网站」，market 增加 3D 打印专区，v1.7.32。"],
      ["12/11 22:33","tools","DSH","3D 打印页（Bambu 风）","机器规格卡、样例网格、材料、三步流程；下单走邮件，不依赖数据库，v1.7.38。"],
      ["12/12 14:11","community","DSH","后台删单 + 买卖双方独立私聊","管理员可看/删所有商单，买家卖家各有独立聊天框，管理员函数全 200。"],
      ["12/12 22:13","community","DSH","v1.7.44 头像与自定义背景","头像上传 + 背景自定义；拆成两个保存按钮，避免只换头像也强制填密码。"],
      ["12/12 22:20","style","DSH","全站像素玻璃拟态（未做完）","这次风格迁移半途转向灯塔风，埋下后面多层覆盖的根。"]
    ]},
    { id:"p6", no:"06", title:"像素灯塔与内容运营", date:"12/13", note:"风格大转向，灯塔光束与水面返工四轮，最后仍被判「不适合」。", nodes:[
      ["12/13 10:43","style","DSH","整体像素风 + 海边灯塔","SVG 像素夜海、红白灯塔、光束、星空、倒影；Press Start 2P + VT323 自托管，v1.7.50。"],
      ["12/13 14:44","style","DSH","中文像素字 Fusion Pixel 12px","679KB 自托管，标题加 3D 阴影；被吐槽「别真做成守夜人」，随后回调，v1.7.51。"],
      ["12/13 15:31","style","DSH","灯与水面返工四轮","灯随鼠标 → 远近模型 → 两个光束不对 → 只照亮当前文本；水面从马赛克改照片质感。"],
      ["12/13 15:24","ops","DSH","后台最后三条 SQL","admin_prints / admin_messages / admin_delete_print 全 200，3D 单与聊天标签有数据。"],
      ["12/13 23:12","tools","DSH","/sites/ 收录 10 个小众游戏站","A Dark Room、Universal Paperclips、Kittens 等逐个实测可访问，v1.7.59。"]
    ]},
    { id:"p7", no:"07", title:"斗笔：从单文件到联机", date:"12/14 – 12/15", note:"真接了 Matter.js 物理引擎，围绕手感与出界判定反复打磨。", nodes:[
      ["12/14 12:08","game","DSH","评估 bfcm.shopify.com/skate","先问「做一份要多少时间多少 token」，再看它本身是个游戏，转而做自己的斗笔。"],
      ["12/14 17:38","game","DSH","单文件斗笔 101KB","Matter.js 内联、纯前端、双人轮流；笔型、弹簧、防滑垫、不同摩擦桌面。"],
      ["12/14 18:15","game","DSH","六屏状态机","菜单 → P1 配笔 → P2 配笔 → 选桌面 → 对战 → 结算；0.25s 淡入，返回保留配置。"],
      ["12/14 19:27","game","DSH","联机与跳转 bug","一人控两支笔、对面动不了；注册后跳回旧 Netlify 域名（允许跳转地址没加新域名）。"],
      ["12/14 20:12","game","DSH","手感与平衡","目标 10 分 / 120 秒；初速 17.5→11.5、阻力 0.026→0.036；笔缩小、桌面加大、加障碍。"],
      ["12/15 09:02","game","DSH","自检：P2 的笔看不见","桌面 1044×624 超出世界画布 1000×640 → 画布 1100×680，resize 同时按宽高缩放。"]
    ]},
    { id:"p8", no:"08", title:"交接 WorkBuddy：体检 + 黏土改版", date:"12/16 – 12/17", note:"第一次有真实无头渲染自检；从「改了啥」变成「亲眼看见效果」。", nodes:[
      ["12/16 20:25","tools","DSH","每个收藏站独立介绍页","加配图、整体美化，新增 WASM Arcade、labpatrickheinztmann、tesana.ai 等。"],
      ["12/17 16:08","tools","DSH","cursor 页面穿模","交接前最后一个 dsh  bug 记录。"],
      ["12/17 21:10","ops","WB","现状盘点","静态站无构建；仓库 Milo-F1/Milo-F1.github.io；Supabase 7 用户、196 访问、1 商品、1 订单。"],
      ["12/17 21:16","ops","WB","体检报告（脱敏）","后台口令明文存 localStorage；plant 表 anon 无 SELECT 导致同步静默失败；斗笔 cfgBack 重复绑定。"],
      ["12/17 21:19","tools","WB","首轮修复","植物同步加可见状态；口令改 sessionStorage；斗笔返回逻辑与双方同时出界计分修好。"],
      ["12/17 22:11","style","WB","奶油风 → 黏土拟态预览","先复刻 clover 胶囊按钮出 3 套奶油配色，再做 4 套马卡龙多巴胺黏土预览，用户选「第一个」。"],
      ["12/17 22:23","style","WB","黏土主题层落地","新增 clay.css / clay-lite.css / clay.js 接入 12 页；从源头停掉灯塔光束脚本。"],
      ["12/17 22:37","mochi","WB","换上最新版 Mochi（b27 Bo）","从用户截图精确抠出 Bo 像素猫生成透明 PNG，原手绘猫备份保留。"],
      ["12/17 22:51","style","WB","about 页「啥都看不见」+ 渲染自检","根因是残留 PS2 浅蓝字压浅底；写了 Swift/WKWebView 无头截图与样式读取工具，修好并批量复检 13 页。"]
    ]},
    { id:"p9", no:"09", title:"上线卡点：没有 GitHub 写权限", date:"12/18 – 12/23", note:"本地改完线上不动，一度只能打包交给用户手传。", nodes:[
      ["12/18 10:34","ops","WB","打包交付而非直接推送","排查 git 配置、SSH、钥匙串均无凭证，github.com 直连断；打包 4.3M / 148 文件交用户上传。"],
      ["12/23 18:33","mochi","DSH","Mochi 白底方框","mochi.png 白底贴进奶油圆框 → mix-blend-mode: multiply 融掉白底，首页与功能卡一起修。"],
      ["12/23 18:53","style","WB","首页 ABOUT ME 深字压深底","线上内联样式带 ID 特异性压过主题层；用 ID 级补丁修复并出单文件修复版。"],
      ["12/23 19:30","ops","DSH","批量推送 409","多文件写入被拒，部分文件漏推，线上与本地出现差异。"]
    ]},
    { id:"p10", no:"10", title:"打通写入，并定位「怎么改都怪」", date:"12/27", note:"找到代理真凶、完成首次推送，并决定不再叠第 5 层，直接重写首页。", nodes:[
      ["12/27 21:45","mochi","DSH","「风格并未同步，Mochi 不会转头」","要求整体网站风格统一、Mochi 继续优化，且转头也要像素风。"],
      ["12/27 21:47","ops","WB","真凶是本地代理","github.com 走 127.0.0.1:58949 超时；绕开代理直连 200，git ls-remote 读到 HEAD。"],
      ["12/27 21:49","ops","WB","连接器只有只读权限","写 tree 返回 403 Resource not accessible by integration；改用 PAT 推送。"],
      ["12/27 22:01","ops","WB","首次真正推送：03a54dd","以线上最新 index.html 为基线只插 56 行修复 CSS，避免旧包整体覆盖，Pages 构建完成。"],
      ["12/27 22:05","style","WB","诊断首页四层设计系统","Apple 极简 → PS2 复古 → 黏土主题 → ABOUT 补丁；结论：不要再叠第 5 层，清空内联 CSS 重写一份。"],
      ["12/27 22:27","style","WB","首页 v1 干净单层预览","一份 home.css、0 !important、统一圆体与草莓泡泡糖配色，保留全部功能 DOM 与脚本。"],
      ["12/27 22:35","style","WB","首页 v2「加满版」","视觉张力 + 内容板块 + 互动动效 + 像素贴纸气质全升级，仍是单一样式表 + 轻互动脚本。"],
      ["12/27 22:37","style","WB","建站手记独立页","基于 dsh 555 条用户消息 + WorkBuddy 9 轮日志，做成可筛选、可搜索的独立页面。"]
    ]}
  ];

  var VERSIONS = [
    ["1.3.0","12/02","品牌站 + 宠物工坊 + 工作模式，开始站点/App 双版本号"],
    ["1.3.3","12/02","邮件登录 + 云同步跑通（Synced 19:09）"],
    ["1.3.4","12/02","/admin/ 汇总后台上线"],
    ["1.6.1","12/03","中文指南页 + 后台按商单细化"],
    ["1.7.1","12/04","吃土豆接入修好（Scratch 运行时）"],
    ["1.7.8","12/05","SDK 本地化、访问统计延后 1.2 秒"],
    ["1.7.9","12/05","迁至 GitHub Pages 根域名 milo-f1.github.io"],
    ["1.7.14","12/06","后台接口与访问统计真正开始记数"],
    ["1.7.20","12/06","游戏加成回滚为只加速度/跳跃"],
    ["1.7.24","12/07","聊天系统：公共频道 + 私聊"],
    ["1.7.31","12/08","气泡挪左下，绕开 Mochi 遮挡"],
    ["1.7.44","12/12","头像与自定义背景系统"],
    ["1.7.50","12/13","像素海边灯塔 + 自托管像素字体"],
    ["1.7.61","12/27","线上当前版本；随后提交 03a54dd 插入 ABOUT 修复补丁"]
  ];

  var RISKS = [
    ["高","GitHub PAT 已暴露","聊天里出现过的 token 具备 repo 写权限，应立即吊销，之后改用 GitHub Actions 或本地脚本推送。"],
    ["高","样式多层叠加","线上首页四层设计系统、三套字族、大量 !important；首页重写版已就绪，上线前应一次性替换而不是再补一层。"],
    ["中","Supabase 免费邮件 2 封/小时","自己测试够用，朋友一多就会静默失败；建议换 SMTP 并恢复 6 位验证码模板。"],
    ["中","plant 表权限","anon 无 SELECT，云同步会失败；前端已加可见状态提示，需在 Supabase 补 GRANT/RLS。"],
    ["中","网络与代理","国内访问 github.com 不稳、本地代理 58949 超时；推送脚本需显式绕过代理或换线路。"],
    ["低","DMG 未签名","别人下载可能被 Gatekeeper 拦截；需开发者证书或在下载页写清右键打开步骤。"]
  ];

  /* ---------- 渲染 ---------- */
  var timelineEl = document.getElementById("timelineRoot");
  var countEl = document.getElementById("storyCount");
  var searchEl = document.getElementById("storySearch");
  var cat = "all", query = "";
  var totalNodes = 0;
  PHASES.forEach(function (p) { totalNodes += p.nodes.length; });

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c];
    });
  }

  function matches(n) {
    if (cat !== "all" && n[1] !== cat) return false;
    if (!query) return true;
    var hay = (n[0] + " " + CAT[n[1]] + " " + n[2] + " " + n[3] + " " + n[4]).toLowerCase();
    return hay.indexOf(query) >= 0;
  }

  function render() {
    var shown = 0, html = "";
    PHASES.forEach(function (p) {
      var rows = p.nodes.filter(matches);
      if (!rows.length) return;
      shown += rows.length;
      html += '<section class="phase" id="' + p.id + '">' +
        '<div class="phase-head">' +
          '<div class="phase-num">' + p.no + '</div>' +
          '<h2>' + esc(p.title) + '</h2>' +
          '<span class="phase-date">' + esc(p.date) + '</span>' +
          '<p class="phase-note">' + esc(p.note) + '</p>' +
        '</div><div class="node-list">';
      rows.forEach(function (n) {
        html += '<article class="node" data-cat="' + n[1] + '">' +
          '<div class="node-top">' +
            '<span class="node-time">' + esc(n[0]) + '</span>' +
            '<span class="node-cat">' + esc(CAT[n[1]]) + '</span>' +
            '<span class="node-src">' + (n[2] === "WB" ? "WorkBuddy" : "DSH 会话") + '</span>' +
          '</div>' +
          '<h3>' + esc(n[3]) + '</h3>' +
          '<p>' + esc(n[4]) + '</p>' +
        '</article>';
      });
      html += '</div></section>';
    });
    timelineEl.innerHTML = html || '<div class="empty-state">没有匹配的节点，换个关键词试试～</div>';
    if (countEl) countEl.textContent = "显示 " + shown + " / " + totalNodes + " 个节点";
  }

  document.querySelectorAll(".filter-chip[data-cat]").forEach(function (b) {
    b.addEventListener("click", function () {
      cat = b.dataset.cat;
      document.querySelectorAll(".filter-chip[data-cat]").forEach(function (x) { x.classList.toggle("on", x === b); });
      render();
    });
  });
  document.querySelectorAll(".filter-chip[data-jump]").forEach(function (b) {
    b.addEventListener("click", function () {
      var t = document.getElementById(b.dataset.jump);
      if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  if (searchEl) searchEl.addEventListener("input", function () {
    query = searchEl.value.trim().toLowerCase();
    render();
  });

  var vr = document.getElementById("versionRail");
  if (vr) vr.innerHTML = VERSIONS.map(function (v) {
    return '<div class="ver-card"><div class="ver-code">' + esc(v[0]) + '</div>' +
      '<div class="ver-date">' + esc(v[1]) + '</div><p>' + esc(v[2]) + '</p></div>';
  }).join("");

  var rl = document.getElementById("riskList");
  if (rl) rl.innerHTML = RISKS.map(function (r) {
    return '<div class="risk"><div class="risk-level">' + esc(r[0]) + '</div>' +
      '<div><h3>' + esc(r[1]) + '</h3><p>' + esc(r[2]) + '</p></div></div>';
  }).join("");

  render();

  /* 回到顶部 */
  var topBtn = document.getElementById("backTop");
  if (topBtn) {
    window.addEventListener("scroll", function () {
      topBtn.classList.toggle("on", window.scrollY > 600);
    }, { passive: true });
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
