// ==========================================
// 四色性格测试 - 核心应用逻辑 v2
// ==========================================

// ---- 状态管理 ----
const state = {
  currentQuestion: 0,
  scores: { red: 0, blue: 0, yellow: 0, green: 0, ei: 50 },
  answers: [],
  result: null
};

// 陆续揭示状态
let _gems = [];
let _gemIdx = 0;
let _challenges = [];
let _challengeIdx = 0;

// 随机打乱（让每次看到的顺序不同）
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---- 页面切换 ----
function showPage(pageId) {
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => {
    if (page.classList.contains('active')) {
      page.classList.remove('active');
      page.classList.add('exit');
      setTimeout(() => page.classList.remove('exit'), 400);
    }
  });
  setTimeout(() => {
    const target = document.getElementById(pageId);
    target.classList.add('active');
    window.scrollTo(0, 0);
  }, 150);
}

// ---- 开始测试 ----
function startQuiz() {
  state.currentQuestion = 0;
  state.scores = { red: 0, blue: 0, yellow: 0, green: 0, ei: 50 };
  state.answers = [];
  state.result = null;
  showPage('page-quiz');
  setTimeout(() => renderQuestion(), 200);
}

// ---- 渲染题目 ----
function renderQuestion() {
  const q = QUESTIONS[state.currentQuestion];
  const total = QUESTIONS.length;
  const num = state.currentQuestion + 1;

  // 进度条
  document.getElementById('progress-fill').style.width = `${(num / total) * 100}%`;
  document.getElementById('progress-text').textContent = `${num}/${total}`;
  document.getElementById('question-num').textContent = `Q${num}`;

  // 题目场景
  document.getElementById('question-scene').textContent = q.scene;

  // 选项
  const container = document.getElementById('options-container');
  container.innerHTML = '';

  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.textContent = String.fromCharCode(65 + idx) + '. ' + opt.text;
    btn.style.animationDelay = `${idx * 0.08}s`;
    btn.classList.add('next');
    btn.addEventListener('click', () => selectOption(idx));
    container.appendChild(btn);
  });

  // 清除上一题的反馈
  const feedbackEl = document.getElementById('option-feedback');
  if (feedbackEl) feedbackEl.remove();
}

// ---- 选择选项（含即时反馈）----
function selectOption(optIdx) {
  const q = QUESTIONS[state.currentQuestion];
  const opt = q.options[optIdx];

  // 视觉反馈
  const buttons = document.querySelectorAll('.quiz-option');
  buttons.forEach(btn => {
    btn.classList.remove('selected');
    btn.style.pointerEvents = 'none'; // 防止重复点击
  });
  buttons[optIdx].classList.add('selected');

  // 记录答案
  state.answers.push({ questionId: q.id, optionIndex: optIdx, text: opt.text, scene: q.scene, feedback: opt.feedback });

  // 累加分数
  Object.keys(opt.scores).forEach(key => {
    state.scores[key] += opt.scores[key];
  });

  // 显示即时反馈
  showFeedback(opt.feedback);

  // 延迟后进入下一题或结果
  setTimeout(() => {
    state.currentQuestion++;
    if (state.currentQuestion < QUESTIONS.length) {
      renderQuestion();
    } else {
      showFlashback();
    }
  }, 1500);
}

// ---- 即时反馈显示 ----
function showFeedback(text) {
  // 移除旧反馈
  const old = document.getElementById('option-feedback');
  if (old) old.remove();

  const fb = document.createElement('div');
  fb.id = 'option-feedback';
  fb.className = 'option-feedback';
  fb.textContent = text;
  document.getElementById('options-container').after(fb);

  // 触发动画
  requestAnimationFrame(() => fb.classList.add('show'));
}

// ---- 闪回分析（替换原 loading 页）----
function showFlashback() {
  showPage('page-loading');

  const container = document.getElementById('loading-content');
  const total = state.answers.length;

  // 选3个代表性答案：第一个、中间、最后一个
  const picks = [
    Math.floor(total * 0.1),   // 前10%
    Math.floor(total * 0.5),   // 中间
    total - 1                   // 最后一个
  ];

  let html = `
    <div class="flashback-container" id="flashback-container">
      <div class="flashback-icon">🔮</div>
      <p class="flashback-title" id="flashback-text">正在回放你的选择...</p>
      <div class="flashback-answers" id="flashback-answers"></div>
      <div class="flashback-progress" id="flashback-progress">
        <div class="flashback-dots">${Array(total).fill('·').join('')}</div>
      </div>
    </div>
  `;
  container.innerHTML = html;

  // 依次闪回选中的答案
  let pickIdx = 0;

  function showNextAnswer() {
    if (pickIdx >= picks.length) {
      // 所有关键答案闪回完毕，进入悬念
      showSuspense();
      return;
    }

    const answerIdx = picks[pickIdx];
    const answer = state.answers[answerIdx];

    const answersEl = document.getElementById('flashback-answers');
    const textEl = document.getElementById('flashback-text');

    // 闪回显示
    const card = document.createElement('div');
    card.className = 'flashback-card';
    card.innerHTML = `
      <div class="flashback-q">"${answer.scene}"</div>
      <div class="flashback-a">"${answer.text}"</div>
      <div class="flashback-comment">${answer.feedback}</div>
    `;
    answersEl.appendChild(card);

    // 更新标题
    const remaining = picks.length - pickIdx - 1;
    if (remaining > 0) {
      textEl.textContent = `分析中...`;
    } else {
      textEl.textContent = `分析完毕`;
    }

    // 滚动到最新
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });

    pickIdx++;
    setTimeout(showNextAnswer, 1200);
  }

  // 0.5秒后开始闪回
  setTimeout(showNextAnswer, 500);
}

// ---- 悬念揭晓 ----
function showSuspense() {
  const container = document.getElementById('loading-content');
  const textEl = document.getElementById('flashback-text');

  textEl.textContent = '你的性格密码是——';
  textEl.classList.add('suspense');

  // 1秒后揭晓结果
  setTimeout(() => {
    state.result = getResult(state.scores);
    renderResult();
  }, 1200);
}

// ---- 渲染结果页 ----
function renderResult() {
  const r = state.result;
  const primaryColor = r.colorData.color;
  const container = document.getElementById('page-result');

  container.innerHTML = `
    <!-- 结果头部 -->
    <div class="result-header">
      <div class="result-badge" style="background: ${primaryColor}">
        ${r.colorData.emoji} ${r.colorData.colorName}${r.eiData.label}
      </div>
      <h2 class="result-title">${r.title}</h2>
      <span class="result-ei-tag">${r.eiData.icon} ${r.eiData.desc}</span>
    </div>

    <!-- 四色一句话简介 -->
    <div class="result-oneliner">${r.colorData.oneLiner}</div>

    <!-- 性格雷达图 -->
    <div class="result-card">
      <div class="result-card-title">📊 你的性格分布</div>
      <div class="radar-container">
        <canvas id="radar-canvas" class="radar-canvas" width="520" height="520"></canvas>
      </div>
    </div>

    <!-- 性格描述 -->
    <div class="result-card">
      <div class="result-card-title">📖 你的性格画像</div>
      <p class="result-desc">${r.colorData.desc}</p>
    </div>

    <!-- 优势 -->
    <div class="result-card">
      <div class="result-card-title">✨ 你的超能力</div>
      <ul class="strength-list">
        ${r.colorData.strengths.map(s => `<li>${s}</li>`).join('')}
      </ul>
    </div>

    <!-- 隐藏彩蛋：一次一条 -->
    <div class="result-card">
      <div class="result-card-title">✨ 别人知道但没告诉你的事</div>
      <ul class="blindspot-list" id="gems-list"></ul>
      <button class="btn-reveal" id="btn-next-gem" onclick="revealNextGem()"></button>
    </div>

    <!-- 小挑战：一次一条 -->
    <div class="result-card">
      <div class="result-card-title">🎯 这周的小挑战</div>
      <ul class="advice-list" id="challenges-list"></ul>
      <button class="btn-reveal" id="btn-next-challenge" onclick="revealNextChallenge()"></button>
    </div>

    <!-- 四色性格小词典（隐藏可展开）-->
    <div class="result-card dictionary-card">
      <button class="btn-dictionary" onclick="toggleDictionary()">
        <span>📖 四色性格小词典</span>
        <span class="dict-arrow" id="dict-arrow">▶</span>
      </button>
      <div class="dictionary-content" id="dictionary-content">
        <div class="dict-section">
          <div class="dict-section-title">🔴 🔵 🟡 🟢 四色是什么？</div>
          <div class="dict-item"><span style="color:var(--red)">红色·快乐型</span> — 天生自带WiFi，人越多越来电。热情、开朗、感染力就是超能力。</div>
          <div class="dict-item"><span style="color:var(--yellow)">黄色·力量型</span> — 天生的决策者。果断、掌控、执行力满格，拍板速度比点外卖还快。</div>
          <div class="dict-item"><span style="color:var(--blue)">蓝色·完美型</span> — 大脑后台永远在跑程序。逻辑、细节、追求完美，靠谱到让人觉得有你在真好。</div>
          <div class="dict-item"><span style="color:var(--green)">绿色·和平型</span> — 人群中的定海神针。不争不抢，但所有人都在不知不觉中被你治愈。</div>
        </div>
        <div class="dict-section">
          <div class="dict-section-title">📢 🌙 E人 vs I人？</div>
          <div class="dict-item"><span>E人</span> — 能量向外扩散，社交是充电，人越多越来劲。</div>
          <div class="dict-item"><span>I人</span> — 能量向内收聚，独处是充电，社交会消耗电量。</div>
          <div class="dict-note">E/I 不是性格好坏，只是能量方向不同。E人需要人群充电，I人需要安静充电。</div>
        </div>
      </div>
    </div>

    <!-- 分享区域 -->
    <div class="share-section">
      <p class="share-hint">觉得准的话，可以让朋友也来试试 👇</p>
      <button class="btn-share" onclick="generateShareCard()">🖼️ 生成性格卡片，保存分享</button>
      <button class="btn-restart" onclick="startQuiz()">🔄 重新测试</button>
    </div>
  `;

  showPage('page-result');

  // 初始化陆续揭示
  initReveal(r);

  // 绘制环形图
  setTimeout(() => drawRingChart(r), 400);
}

// ---- 四色词典展开/收起 ----
function toggleDictionary() {
  const content = document.getElementById('dictionary-content');
  const arrow = document.getElementById('dict-arrow');
  const isOpen = content.classList.contains('open');

  if (isOpen) {
    content.classList.remove('open');
    arrow.textContent = '▶';
  } else {
    content.classList.add('open');
    arrow.textContent = '▼';
  }
}

// ---- 陆续揭示机制 ----
function initReveal(r) {
  _gems = shuffle(r.colorData.hiddenGems);
  _gemIdx = 0;
  _challenges = shuffle(r.colorData.challenges);
  _challengeIdx = 0;

  const gemList = document.getElementById('gems-list');
  gemList.innerHTML = '';
  addGemItem();

  const chList = document.getElementById('challenges-list');
  chList.innerHTML = '';
  addChallengeItem();
}

function addGemItem() {
  const list = document.getElementById('gems-list');
  const li = document.createElement('li');
  li.className = 'reveal-item';
  li.textContent = _gems[_gemIdx];
  list.appendChild(li);

  const btn = document.getElementById('btn-next-gem');
  if (_gemIdx >= _gems.length - 1) {
    btn.textContent = '已全部解锁 🎉';
    btn.classList.add('done');
    btn.onclick = null;
  } else {
    btn.textContent = '下一条 ✨';
  }
}

function revealNextGem() {
  if (_gemIdx >= _gems.length - 1) return;
  _gemIdx++;
  addGemItem();
}

function addChallengeItem() {
  const list = document.getElementById('challenges-list');
  const li = document.createElement('li');
  li.className = 'reveal-item';
  li.textContent = _challenges[_challengeIdx];
  list.appendChild(li);

  const btn = document.getElementById('btn-next-challenge');
  if (_challengeIdx >= _challenges.length - 1) {
    btn.textContent = '已全部解锁 🏆';
    btn.classList.add('done');
    btn.onclick = null;
  } else {
    btn.textContent = '接受挑战 →';
  }
}

function revealNextChallenge() {
  if (_challengeIdx >= _challenges.length - 1) return;
  _challengeIdx++;
  addChallengeItem();
}

// ---- 环形图绘制（做法A：外环固定，内环随E/I变化）----
function drawRingChart(r) {
  const canvas = document.getElementById('radar-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const cx = W / 2;
  const cy = H / 2;
  const R = W * 0.38; // 外环固定大小

  const isE = r.eiType === 'E';
  const eiNorm = r.scores.ei / 100;
  const r_inner = R * (0.25 + eiNorm * 0.35); // 内环：E大(60%)→I小(25%)

  const colors = ['#E74C3C', '#3498DB', '#F39C12', '#2ECC71'];
  const labels = ['红色', '蓝色', '黄色', '绿色'];
  const values = [r.scores.red, r.scores.blue, r.scores.yellow, r.scores.green];
  const total = values.reduce((s, v) => s + v, 0);

  // 光晕效果
  if (isE) {
    const glow = ctx.createRadialGradient(cx, cy, R * 0.85, cx, cy, R + 35);
    glow.addColorStop(0, `rgba(255,107,107,${0.04 + eiNorm * 0.06})`);
    glow.addColorStop(1, 'rgba(255,200,100,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, R + 35, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const iNorm = 1 - eiNorm;
    const glow = ctx.createRadialGradient(cx, cy, r_inner * 0.2, cx, cy, R + 25);
    glow.addColorStop(0, `rgba(162,155,254,${0.05 + iNorm * 0.08})`);
    glow.addColorStop(1, 'rgba(108,92,231,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, R + 25, 0, Math.PI * 2);
    ctx.fill();
  }

  // 四色环形图（按分数从高到低排列）
  const segments = values.map((v, i) => ({ val: v, color: colors[i], label: labels[i] }));
  segments.sort((a, b) => b.val - a.val);

  let angle = -Math.PI / 2;
  segments.forEach(seg => {
    const sweep = (seg.val / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, R, angle, angle + sweep);
    ctx.arc(cx, cy, r_inner, angle + sweep, angle, true);
    ctx.closePath();
    ctx.fillStyle = seg.color;
    ctx.fill();
    angle += sweep;
  });

  // 四色百分比标签（外环外面）
  const labelR = R + 35;
  angle = -Math.PI / 2;
  segments.forEach(seg => {
    const sweep = (seg.val / total) * Math.PI * 2;
    if (seg.val / total > 0.08) {
      const mid = angle + sweep / 2;
      const lx = cx + Math.cos(mid) * labelR;
      const ly = cy + Math.sin(mid) * labelR;
      ctx.font = 'bold 20px -apple-system, sans-serif';
      ctx.fillStyle = seg.color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(seg.label, lx, ly - 12);
      ctx.font = '18px -apple-system, sans-serif';
      ctx.fillStyle = '#636E72';
      ctx.fillText(Math.round(seg.val / total * 100) + '%', lx, ly + 12);
    }
    angle += sweep;
  });

  // 箭头（内环内侧边缘，白色区域里）
  const arrowLen = 7 + Math.abs(r.scores.ei - 50) / 50 * 14;
  const arrowEdge = r_inner - 3;
  const arrowColor = isE ? 'rgba(231,76,60,0.4)' : 'rgba(108,92,231,0.4)';
  const arrowHeadSize = arrowLen * 0.45;
  const dirs = [[0, -1], [0, 1], [-1, 0], [1, 0]];

  dirs.forEach(([dx, dy]) => {
    ctx.save();
    ctx.strokeStyle = arrowColor;
    ctx.fillStyle = arrowColor;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';

    let sx, sy, ex, ey;
    if (isE) {
      sx = cx + dx * (arrowEdge - arrowLen);
      sy = cy + dy * (arrowEdge - arrowLen);
      ex = cx + dx * arrowEdge;
      ey = cy + dy * arrowEdge;
    } else {
      sx = cx + dx * arrowEdge;
      sy = cy + dy * arrowEdge;
      ex = cx + dx * (arrowEdge - arrowLen);
      ey = cy + dy * (arrowEdge - arrowLen);
    }

    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, ey);
    ctx.stroke();

    const a = Math.atan2(ey - sy, ex - sx);
    ctx.beginPath();
    ctx.moveTo(ex, ey);
    ctx.lineTo(ex - Math.cos(a - 0.45) * arrowHeadSize, ey - Math.sin(a - 0.45) * arrowHeadSize);
    ctx.lineTo(ex - Math.cos(a + 0.45) * arrowHeadSize, ey - Math.sin(a + 0.45) * arrowHeadSize);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });

  // 中心文字
  const label = isE ? 'E人' : 'I人';
  const value = r.scores.ei + '%';
  ctx.font = 'bold 24px -apple-system, sans-serif';
  ctx.fillStyle = isE ? '#D63031' : '#6C5CE7';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, cx, cy - 14);
  ctx.font = 'bold 28px -apple-system, sans-serif';
  ctx.fillStyle = '#555';
  ctx.fillText(value, cx, cy + 18);
}

// ---- 生成分享卡片（含共鸣文字 + 链接区域）----
function generateShareCard() {
  const r = state.result;
  if (!r) return;

  const canvas = document.getElementById('share-canvas');
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;

  // 背景渐变（使用主性格颜色）
  const grad = ctx.createLinearGradient(0, 0, W, H);
  const mainColor = r.colorData.color;
  grad.addColorStop(0, '#1a1a2e');
  grad.addColorStop(0.4, '#16213e');
  grad.addColorStop(1, mainColor + '40');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // 装饰圆
  ctx.globalAlpha = 0.08;
  ctx.beginPath();
  ctx.arc(W * 0.85, H * 0.12, 180, 0, Math.PI * 2);
  ctx.fillStyle = mainColor;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(W * 0.15, H * 0.88, 140, 0, Math.PI * 2);
  ctx.fillStyle = '#6C5CE7';
  ctx.fill();
  ctx.globalAlpha = 1;

  // 主色圆形徽章
  const badgeX = W / 2;
  const badgeY = H * 0.18;
  const badgeR = 70;
  ctx.beginPath();
  ctx.arc(badgeX, badgeY, badgeR, 0, Math.PI * 2);
  ctx.fillStyle = mainColor;
  ctx.fill();

  // 徽章 emoji
  ctx.font = '56px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(r.colorData.emoji, badgeX, badgeY);

  // 颜色名 + E/I
  ctx.font = 'bold 30px -apple-system, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillText(`${r.colorData.colorName}${r.eiData.label}`, badgeX, badgeY + badgeR + 40);

  // 标题
  ctx.font = 'bold 36px -apple-system, sans-serif';
  ctx.fillStyle = '#FFFFFF';
  wrapText(ctx, r.title, W / 2, H * 0.42, W - 100, 48);

  // 分隔线
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(W * 0.15, H * 0.52);
  ctx.lineTo(W * 0.85, H * 0.52);
  ctx.stroke();

  // 性格描述（取前80字）
  ctx.font = '22px -apple-system, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  const shortDesc = r.colorData.desc.length > 80 ? r.colorData.desc.substring(0, 80) + '...' : r.colorData.desc;
  wrapText(ctx, shortDesc, W / 2, H * 0.58, W - 120, 34);

  // 共鸣 CTA
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath();
  ctx.moveTo(W * 0.15, H * 0.72);
  ctx.lineTo(W * 0.85, H * 0.72);
  ctx.stroke();

  ctx.font = 'bold 28px -apple-system, sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('这说的是我吗😂', W / 2, H * 0.78);

  ctx.font = '24px -apple-system, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.fillText('你也来测测，看看准不准～', W / 2, H * 0.83);

  // 底部链接区域
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  roundRectFill(ctx, W * 0.2, H * 0.87, W * 0.6, 50, 25);

  ctx.font = '20px -apple-system, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.fillText('长按识别 / 扫码开始测试', W / 2, H * 0.897);

  // 底部署名
  ctx.font = '18px -apple-system, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.fillText('四色性格测试 · 红蓝黄绿 × E人I人', W / 2, H * 0.96);

  // 下载图片
  canvas.toBlob(blob => {
    if (!blob) {
      showToast('生成失败，请重试');
      return;
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `我的性格-${r.colorData.colorName}${r.eiData.label}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('卡片已保存到相册/下载 📱');
  }, 'image/png');
}

// 圆角矩形填充
function roundRectFill(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.fill();
}

// ---- 文字自动换行 ----
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const chars = text.split('');
  let line = '';
  let currentY = y;

  for (let i = 0; i < chars.length; i++) {
    const testLine = line + chars[i];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && line.length > 0) {
      ctx.fillText(line, x, currentY);
      line = chars[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, currentY);
}

// ---- Toast 提示 ----
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ---- 初始化 ----
document.addEventListener('DOMContentLoaded', () => {
  // 首页已通过 HTML class="active" 显示
});
