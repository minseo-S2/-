const LS = 'pogeul_v6';
const DEMO = [];

const CARD_RANKS = [
  { key:'elem',   minPosts:0,   minCmts:0,   minLikes:0,   reward:0,  limit:1,    card:'학생증', org:'별빛초',    label:'초딩',  sub:'1학년 꿈나무',   bg:'#fffdf2', border:'#f0b84b', accent:'#a66a00' },
  { key:'mid',    minPosts:1,   minCmts:0,   minLikes:0,   reward:10, limit:3,    card:'학생증', org:'별빛중',    label:'중딩',  sub:'2학년 질풍노도', bg:'#f2fff6', border:'#4eb878', accent:'#196b3b' },
  { key:'high',   minPosts:5,   minCmts:10,  minLikes:15,  reward:20, limit:5,    card:'학생증', org:'별빛고',    label:'고딩',  sub:'3학년 반짝반짝', bg:'#f8f3ff', border:'#9f7be0', accent:'#4d2b99' },
  { key:'univ',   minPosts:15,  minCmts:30,  minLikes:35,  reward:35, limit:8,    card:'학생증', org:'별빛대',    label:'대딩',  sub:'캠퍼스 새내기',   bg:'#f0f8ff', border:'#539be0', accent:'#1b4e8f' },
  { key:'alba',   minPosts:30,  minCmts:60,  minLikes:60,  reward:50, limit:12,   card:'명찰',   org:'별빛카페',  label:'알바생', sub:'열일하는 크루',  bg:'#fff5f0', border:'#eb8752', accent:'#994010' },
  { key:'worker', minPosts:50,  minCmts:100, minLikes:100, reward:80, limit:999,  card:'사원증', org:'별빛그룹',  label:'회사원', sub:'신입 직장인',    bg:'#f3f7fa', border:'#4d6e8a', accent:'#1c3b57' },
  { key:'lead',   minPosts:80,  minCmts:160, minLikes:160, reward:100,limit:999,  card:'사원증', org:'별빛그룹',  label:'팀장',   sub:'핵심 에이스',    bg:'#eef2ff', border:'#5268c9', accent:'#1e328a' },
  { key:'exec',   minPosts:0, minCmts:0, minLikes:0, reward:0, limit:999, staffOnly:true, card:'출입증', org:'별빛그룹',  label:'임원',   sub:'운영진 · 회장님 임명', bg:'#f5f2ff', border:'#6a4bc4', accent:'#321a7a' },
  { key:'ceo',    minPosts:0, minCmts:0, minLikes:0, reward:0, limit:999, staffOnly:true, card:'대표증', org:'별빛그룹',  label:'사장',   sub:'부운영진 · 회장님 임명', bg:'#fff7e8', border:'#d49a24', accent:'#7a5200' }
];
const CHAIRMAN_RANK = { key:'chair', minPosts:0, minCmts:0, minLikes:0, limit:9999, card:'회장증', org:'별빛그룹', label:'👑 회장', sub:'창립자 · 영구 VIP', bg:'linear-gradient(135deg,#fff9db,#ffe58f)', border:'#c48a0a', accent:'#784d00' };

const OFFICIAL_PROMO_POSTS = [
  {
    id: 9001, cat: 'promo', title: '📌 [고정] 민서 공식 계정 · 청원 · 미니홈피 · 게임 링크 모음',
    body: '아래 링크 누르면 각 사이트로 바로 이동해요!',
    links: [
      { label: '국회 국민동의청원 · 원하청 사각지대 개선', url: 'https://petitions.assembly.go.kr/proceed/onGoingAll/5CB3F592A22F565DE064B49691C6967B' },
      { label: '소리내봄 · 진행 중인 국민청원 모음', url: 'https://www.sorinaebom.kr/' },
      { label: '민서 X(트위터) 본계 · @minseo__S2', url: 'https://x.com/minseo__S2' },
      { label: '민서 유튜브 · 팩트와 멘트 (@factnment)', url: 'https://www.youtube.com/@factnment' },
      { label: '민서의 싸이월드 감성 미니홈피 (공개 웹)', url: 'https://minseo-s2.github.io/-/' },
      { label: '싸이월드감성미니홈피 (세로형 · 피클 스토어)', url: 'https://pickle.com/s/J6Ehg6Mn2w985ScxjqrKfg' },
      { label: '싸이월드감성 미니홈피 (가로형 · 피클 스토어)', url: 'https://pickle.com/s/ItPHDJoHxODLbg5YCtqpkQ' },
      { label: '먹고싸고 · 병맛 낙서 똥 게임 (피클 스토어)', url: 'https://pickle.com/s/e-nZjkdlvbz-RybfPuOr_Q' }
    ],
    who: '👑 민서 회장', time: '고정', likes: 0, like: 0, comments: []
  }
];

const OFFICIAL_GAMES = [
  {
    id: 8001, icon: '💩', title: '먹고싸고',
    desc: '음식 먹고 작은 똥을 한 줄씩 쌓는 병맛 오락실 감성 게임!',
    url: 'https://minseo-s2.github.io/-/ddong-worm/',
    storeUrl: 'https://pickle.com/s/e-nZjkdlvbz-RybfPuOr_Q',
    who: '👑 민서 회장', time: '공식', likes: 0, like: 0
  },
  {
    id: 8003, icon: '🐣', title: '삐빅! 알친구',
    desc: '그 시절 문방구 전자완구 감성! 7종 도트 친구 부화·육성·산책·교배',
    url: 'https://minseo-s2.github.io/-/alchingu/',
    who: '👑 민서 회장', time: '공식', likes: 0, like: 0
  }
];

function getCardRank(s){
  if (s && s.isChairman) return { cur: CHAIRMAN_RANK, next: null, posts: s.totalPosts || 0, cmts: s.totalCmts || 0, likes: s.totalLikes || 0, pct: 100 };
  if (s && s.appointedRole === 'ceo') return { cur: CARD_RANKS.find(r=>r.key==='ceo'), next: null, posts: s.totalPosts || 0, cmts: s.totalCmts || 0, likes: s.totalLikes || 0, pct: 100 };
  if (s && s.appointedRole === 'exec') return { cur: CARD_RANKS.find(r=>r.key==='exec'), next: null, posts: s.totalPosts || 0, cmts: s.totalCmts || 0, likes: s.totalLikes || 0, pct: 100 };
  const posts = (s && s.totalPosts) || 0;
  const cmts  = (s && s.totalCmts)  || 0;
  const likes = (s && s.totalLikes) || 0;
  const greet = !!(s && s.greetDone);
  let idx = 0;
  for (let i = 1; i < CARD_RANKS.length; i++){
    const r = CARD_RANKS[i];
    if (i === 1) {
      if (greet || (posts >= r.minPosts && likes >= 5)) idx = 1;
    } else if (r.staffOnly) { break; }
    else if (posts >= r.minPosts && cmts >= r.minCmts && likes >= r.minLikes) {
      idx = i;
    } else {
      break;
    }
  }
  const cur = CARD_RANKS[idx];
  const rawNext = CARD_RANKS[idx + 1] || null;
  const next = (rawNext && rawNext.staffOnly) ? null : rawNext;
  let pct = 100;
  if (next){
    if (idx === 0) pct = greet ? 100 : 10;
    else {
      const p1 = Math.min(1, posts / Math.max(1, next.minPosts));
      const p2 = Math.min(1, cmts  / Math.max(1, next.minCmts));
      const p3 = Math.min(1, likes / Math.max(1, next.minLikes));
      pct = Math.round(((p1 + p2 + p3) / 3) * 100);
    }
  }
  return { cur, next, posts, cmts, likes, pct };
}

const DAILY_LIMIT = {
  elem: 1,   // 가입인사 1회
  mid: 3,    // 중딩 하루 3개
  high: 5,   // 고딩 하루 5개
  univ: 8,   // 대딩 하루 8개
  alba: 12,  // 알바생 하루 12개
  worker: 999,
  lead: 999,
  exec: 999,
  ceo: 999,
  chair: 9999
};

function todayKey(){
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
}

function getDailyLimit(s){
  if (s && s.isChairman) return 9999;
  const r = getCardRank(s).cur.key;
  return DAILY_LIMIT[r] || 3;
}

function getTodayPostCount(s){
  const tk = todayKey();
  if (!s || s.postCountDate !== tk) return 0;
  return s.todayPosts || 0;
}


// --- 피클 앱 ↔ 공개 웹 6자리 연동 코드 & 무료 DB(수파베이스) 연결 슬롯 ---
const DB_CONFIG = {
  url: 'https://edxsngnokhtxpyfnifdp.supabase.co',
  anonKey: 'sb_publishable_5-1euYRHenUZ5j12uoDOpQ_B5p4VW7c'
};

function isCloudReady(){
  return !!(DB_CONFIG.url && DB_CONFIG.anonKey);
}
function _sbHeaders(){
  return {
    'apikey': DB_CONFIG.anonKey,
    'Authorization': 'Bearer ' + DB_CONFIG.anonKey,
    'Content-Type': 'application/json'
  };
}
async function sbKvGet(k){
  if (!isCloudReady() || !location.protocol.startsWith('http')) return null;
  try {
    const r = await fetch(`${DB_CONFIG.url}/rest/v1/pr_kv?k=eq.${encodeURIComponent(k)}&select=v&order=id.desc&limit=1`, { headers: _sbHeaders() });
    if (!r.ok) return null;
    const rows = await r.json();
    if (!rows || !rows.length) return null;
    return JSON.parse(rows[0].v);
  } catch(e){ return null; }
}
async function sbKvSet(k, obj){
  if (!isCloudReady() || !location.protocol.startsWith('http')) return false;
  try {
    const hdr = _sbHeaders();
    await fetch(`${DB_CONFIG.url}/rest/v1/pr_kv?k=eq.${encodeURIComponent(k)}`, { method: 'DELETE', headers: hdr });
    const r = await fetch(`${DB_CONFIG.url}/rest/v1/pr_kv`, {
      method: 'POST',
      headers: hdr,
      body: JSON.stringify({ k, v: JSON.stringify(obj) })
    });
    return r.ok;
  } catch(e){ return false; }
}
let _sbSyncTimer = null;
function sbSchedulePush(s){
  if (!isCloudReady() || !location.protocol.startsWith('http') || !s) return;
  clearTimeout(_sbSyncTimer);
  _sbSyncTimer = setTimeout(() => {
    try {
      if (s.boardPosts) sbKvSet('shared:posts', { ts: Date.now(), items: s.boardPosts.slice(0, 120) });
      if (s.isChairman && s.adminCfg) sbKvSet('shared:adminCfg', { ts: Date.now(), cfg: s.adminCfg });
      if (s.loggedIn && s.userId && s._pwHash){
        sbKvSet('acc:' + s.userId, {
          id: s.userId, pwHash: s._pwHash, nick: s.nick, gender: s.gender,
          code: s.code, isChairman: !!s.isChairman, appointedRole: s.appointedRole || '',
          candy: s.candy || 0, hair: s.hair || '', hairColor: s.hairColor || '',
          outfit: s.outfit || 'basic', roomBg: s.roomBg || 'sky',
          bubbleSkin: s.bubbleSkin || '', status: s.status || '', mood: s.mood || '😊',
          ownedItems: s.ownedItems || [], friends: s.friends || [], updatedAt: Date.now()
        });
      }
    } catch(e){}
  }, 1200);
}
async function sbPullShared(s){
  if (!isCloudReady() || !location.protocol.startsWith('http') || !s) return false;
  let changed = false;
  try {
    const [postsDoc, cfgDoc] = await Promise.all([
      sbKvGet('shared:posts'),
      sbKvGet('shared:adminCfg')
    ]);
    if (postsDoc && Array.isArray(postsDoc.items) && postsDoc.items.length){
      s.boardPosts = postsDoc.items;
      changed = true;
    }
    if (cfgDoc && cfgDoc.cfg && typeof cfgDoc.cfg === 'object'){
      s.adminCfg = cfgDoc.cfg;
      changed = true;
    }
  } catch(e){}
  return changed;
}

function genLinkCode(){
  const n = Math.floor(100000 + Math.random() * 900000);
  return String(n);
}

function ensureLinkCode(s){
  if (!s.linkCode || !/^\d{6}$/.test(s.linkCode)) s.linkCode = genLinkCode();
  return s.linkCode;
}


const HAIR_STYLES = [
  { key:'f_bun',      g:'f', label:'올림머리',     full:'img/char_basic.png',      face:'img/face_basic.png' },
  { key:'f_shortcut', g:'f', label:'숏컷',         full:'img/char_f_shortcut.png', face:'img/face_f_shortcut.png' },
  { key:'f_bob',      g:'f', label:'단발머리',     full:'img/char_f_bob.png',      face:'img/face_f_bob.png' },
  { key:'f_long',     g:'f', label:'긴 생머리',    full:'img/char_f_long.png',     face:'img/face_f_long.png' },
  { key:'m_down',     g:'m', label:'덮은머리',     full:'img/char_male.png',       face:'img/face_male.png' },
  { key:'m_comma',    g:'m', label:'가르마 펌',    full:'img/char_m_comma.png',    face:'img/face_m_comma.png' },
  { key:'m_short',    g:'m', label:'짧은 투블럭',  full:'img/char_m_short.png',    face:'img/face_m_short.png' }
];
const CHAIRMAN_AVATAR = { key:'chairman', label:'👑 핑크 힙 회장님', full:'img/char_chairman.png', face:'img/face_chairman.png' };
const JUNHUI_AVATAR = { key:'junhui', label:'🖤 준희 전용 착장', full:'img/char_junhui.png', face:'img/face_junhui.png', ceoOnly:true };
const RINA_AVATAR = { key:'rina', label:'🎀 리나 전용 세일러 착장', full:'img/char_rina.png', face:'img/face_rina.png', ceoOnly:true };
const CEO_AVATAR = { key:'ceo', label:'💼 사장·임원 럭셔리 착장', full:'img/char_ceo.png', face:'img/face_ceo.png', ceoOnly:true };
const PRESET_RANKS = { '0707': 'exec', '7724': 'ceo', '4841': 'ceo', '1031': 'ceo' };
const HAIR_COLORS = [
  { key:'',        label:'원본',       dot:'#c8b8a6', rgb:null },
  { key:'black',   label:'블랙',       dot:'#1e1e24', rgb:[46,46,56] },
  { key:'choco',   label:'초코브라운', dot:'#5c3824', rgb:[122,78,52] },
  { key:'ash',     label:'애쉬브라운', dot:'#8b7b6e', rgb:[158,142,128] },
  { key:'blonde',  label:'금발',       dot:'#e6c15a', rgb:[242,202,98] },
  { key:'pink',    label:'핑크',       dot:'#f274a8', rgb:[242,116,168] },
  { key:'coral',   label:'코랄오렌지', dot:'#f0885a', rgb:[244,136,88] },
  { key:'lavender',label:'라벤더',     dot:'#a784e8', rgb:[168,132,235] },
  { key:'mint',    label:'민트블루',   dot:'#57b8c9', rgb:[88,188,205] },
  { key:'silver',  label:'실버',       dot:'#cbd2dc', rgb:[214,220,230] }
];
const _hairDyeCache = {};
function getHairFilter(){ return ''; }
function applyHairDyeToEl(el, rawSrc, colorKey, isFace){
  if (!el) return;
  el.style.filter = '';
  const cObj = colorKey && HAIR_COLORS.find(x => x.key === colorKey && x.rgb);
  if (!cObj){ el.src = rawSrc; return; }
  const cacheKey = rawSrc + '|' + colorKey + '|' + (isFace ? 'f' : 'c');
  if (_hairDyeCache[cacheKey]){ el.src = _hairDyeCache[cacheKey]; return; }
  const img = new Image();
  img.onload = () => {
    try {
      const w = img.naturalWidth, h = img.naturalHeight;
      const cv = document.createElement('canvas');
      cv.width = w; cv.height = h;
      const ctx = cv.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const id = ctx.getImageData(0, 0, w, h);
      const d = id.data;
      const yLim = isFace ? Math.floor(h * 0.96) : Math.floor(h * 0.365);
      const [tr, tg, tb] = cObj.rgb;
      for (let y = 0; y < yLim; y++){
        for (let x = 0; x < w; x++){
          const i = (y * w + x) * 4;
          if (d[i+3] < 140) continue;
          const r = d[i], g = d[i+1], b = d[i+2];
          const luma = 0.299*r + 0.587*g + 0.114*b;
          // Preserve pure black outline, skin, whites, lips & blush — dye ONLY hair strands
          if (luma >= 22 && luma < 110){
            const shade = Math.min(1.32, Math.max(0.32, luma / 68));
            d[i]   = Math.min(255, Math.round(tr * shade));
            d[i+1] = Math.min(255, Math.round(tg * shade));
            d[i+2] = Math.min(255, Math.round(tb * shade));
          }
        }
      }
      ctx.putImageData(id, 0, 0);
      const url = cv.toDataURL('image/png');
      _hairDyeCache[cacheKey] = url;
      el.src = url;
    } catch(e){
      el.src = rawSrc;
    }
  };
  img.onerror = () => { el.src = rawSrc; };
  img.src = rawSrc;
}
const CHAR_NECK_Y = {
  'char_chairman.png': 0.375,
  'char_ceo.png':      0.325,
  'char_basic.png':    0.375,
  'char_f_bob.png':    0.334,
  'char_f_long.png':   0.338,
  'char_f_shortcut.png': 0.332,
  'char_m_comma.png':  0.322,
  'char_m_short.png':  0.316,
  'char_male.png':     0.324
};
function _neckRatio(src){
  const f = (src || '').split('/').pop().split('?')[0];
  return CHAR_NECK_Y[f] || 0.355;
}
function applyOutfitHairDye(el, hairFullSrc, outfitKey, colorKey){
  if (!el) return;
  el.style.filter = '';
  const bodySrc = (outfitKey === 'chair_hip') ? CHAIRMAN_AVATAR.full
                : (outfitKey === 'ceo_lux')   ? CEO_AVATAR.full
                : null;
  if (!bodySrc || hairFullSrc === bodySrc){
    applyHairDyeToEl(el, bodySrc || hairFullSrc, colorKey, false);
    return;
  }
  const cacheKey = 'comp2|' + bodySrc + '|' + hairFullSrc + '|' + (colorKey || '');
  if (_hairDyeCache[cacheKey]){ el.src = _hairDyeCache[cacheKey]; return; }
  const hImg = new Image();
  const bImg = new Image();
  let loaded = 0;
  const done = () => {
    loaded++;
    if (loaded < 2) return;
    try {
      const bw = bImg.naturalWidth, bh = bImg.naturalHeight;
      const hw = hImg.naturalWidth, hh = hImg.naturalHeight;
      const bNeck = Math.floor(bh * _neckRatio(bodySrc));
      const hNeck = Math.floor(hh * _neckRatio(hairFullSrc));
      const scale = (bw * 0.88) / hw;
      const nw = Math.round(hw * scale), nh = Math.round(hNeck * scale);
      const dx = Math.round((bw - nw) / 2);
      const dy = bNeck - nh + 4;
      const cv = document.createElement('canvas');
      cv.width = bw; cv.height = bh;
      const ctx = cv.getContext('2d');
      ctx.drawImage(bImg, 0, 0, bw, bh);
      ctx.clearRect(0, 0, bw, bNeck);
      ctx.drawImage(hImg, 0, 0, hw, hNeck, dx, Math.max(0, dy), nw, nh);
      const url = cv.toDataURL('image/png');
      if (colorKey){
        applyHairDyeToEl(el, url, colorKey, false);
      } else {
        _hairDyeCache[cacheKey] = url;
        el.src = url;
      }
    } catch(e){
      applyHairDyeToEl(el, hairFullSrc, colorKey, false);
    }
  };
  hImg.onerror = () => { applyHairDyeToEl(el, bodySrc, colorKey, false); };
  bImg.onerror = () => { applyHairDyeToEl(el, hairFullSrc, colorKey, false); };
  hImg.onload = done; bImg.onload = done;
  hImg.src = hairFullSrc; bImg.src = bodySrc;
}
function applyChairOutfitHair(el, hairFullSrc, colorKey){
  applyOutfitHairDye(el, hairFullSrc, 'chair_hip', colorKey);
}
function isLuxUnlocked(s){
  return !!(s && (s.isChairman || s.appointedRole === 'ceo' || s.appointedRole === 'exec' || String(s.code) === '7724' || String(s.code) === '4841' || String(s.code) === '1031'));
}
function isHairDyeUnlocked(s){
  if (!s) return false;
  if (isLuxUnlocked(s)) return true;
  return Array.isArray(s.ownedItems) && s.ownedItems.includes('hair_dye');
}

const ROOM_BGS = [
  { key:'sky',      label:'파스텔 하늘방',  img:'img/room_basic_sky.png',      price:0,  free:true },
  { key:'cozy',     label:'따뜻한 크림방',  img:'img/room_basic_cozy.png',     price:0,  free:true },
  { key:'cafe',     label:'핑크 카페방',    img:'img/room_basic_cafe.png',     price:0,  free:true },
  { key:'gaming',   label:'🎮 럭셔리 다크 게이밍룸', img:'img/room_junhui_gaming.png', price:0, ceoOnly:true },
  { key:'ceo',      label:'💼 사장·임원 집무실', img:'img/room_ceo_bg.png',    price:0,  ceoOnly:true },
  { key:'chairman', label:'👑 회장님 펜트하우스', img:'img/room_chairman_bg.png', price:0, vipOnly:true }
];

const SHOP_ITEMS = [
  { id:'bub_pink',  kind:'bubble', name:'💖 하트핑크 말풍선', desc:'통통 튀는 분홍 테두리 말풍선 스킨', price:15 },
  { id:'bub_sky',   kind:'bubble', name:'☁️ 구름하늘 말풍선', desc:'몽글몽글 파스텔 하늘 말풍선 스킨', price:15 },
  { id:'bub_gold',  kind:'bubble', name:'✨ 골드빛 말풍선',   desc:'반짝이는 금테 말풍선 스킨',         price:30 },
  { id:'ticket_1',  kind:'ticket', name:'📝 추가 글쓰기 티켓', desc:'오늘 글 한도 +1회 즉시 추가',      price:5  },
  { id:'nick_glow', kind:'badge',  name:'🌟 반짝 닉네임 테두리', desc:'이름 옆에 반짝이는 꾸밈 테두리', price:25 },
  { id:'promo_pin', kind:'promo',  name:'📌 홍보글 주간 고정권', desc:'홍보게시판 맨 위 고정 슬롯',     price:40 },
  { id:'fit_halo',   kind:'outfit', name:'😇 반짝 천사 고리', desc:'머리 위에 둥실 뜬 천사 고리', price:20 },
  { id:'hair_shortcut', kind:'hair', key:'f_shortcut', name:'✂️ 숏컷 머리', desc:'산뜻한 여성 숏컷 스타일', price:10 },
  { id:'hair_bob',      kind:'hair', key:'f_bob',      name:'💇 단발머리', desc:'귀여운 여성 단발 스타일', price:12 },
  { id:'hair_long',     kind:'hair', key:'f_long',     name:'💃 긴 생머리', desc:'청순한 여성 긴 생머리', price:15 },
  { id:'hair_male',     kind:'hair', key:'m_down',     name:'🧑 덮은머리', desc:'부드러운 남성 덮은머리', price:10 },
  { id:'hair_comma',    kind:'hair', key:'m_comma',    name:'🌀 가르마 펌', desc:'세련된 남성 가르마 펌', price:12 },
  { id:'hair_short',    kind:'hair', key:'m_short',    name:'💈 짧은 투블럭', desc:'깔끔한 남성 짧은 투블럭', price:10 },
  { id:'hair_dye',      kind:'dye',  name:'🎨 헤어 염색 자유 이용권', desc:'10가지 머리 색깔을 언제든 자유롭게 변경!', price:10 },
  { id:'vip_chair', kind:'vip',    name:'👑 핑크 힙 회장님 착장', desc:'민서회장님 1명 전용 · 구매 불가', price:0, vipOnly:true },
  { id:'vip_room',  kind:'vip',    name:'🏰 개부자 회장님방',     desc:'민서회장님 1명 전용 · 구매 불가', price:0, vipOnly:true }
];

function defaultState() {
  return {
    loggedIn: false,
    userId: '',
    nick: '게스트',
    code: '----',
    status: '',
    gender: 'f',
    outfit: 'basic',
    customAvatar: '',
    candy: 0,
    candyLog: [],
    totalPosts: 0,
    totalCmts: 0,
    totalLikes: 0,
    isChairman: false,
    users: [],
    friends: [],
    notes: [],
    oneline: [],
    guestbook: [],
    boardPosts: OFFICIAL_PROMO_POSTS.map(x => ({ ...x, comments: [] })),
    prompts: [],
    games: OFFICIAL_GAMES.map(x => ({ ...x }))
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(LS);
    if (!raw) return defaultState();
    const s = JSON.parse(raw);
    const st = Object.assign(defaultState(), s);
    if (!Array.isArray(st.games)) st.games = [];
    st.games = st.games.filter(g => g && g.id !== 8002 && g.title !== '루네벨 마법학교');
    // v87: 공식 미니게임(먹고싸고·삐빅! 알친구)을 기존 저장 사용자에게도 중복 없이 자동 반영
    OFFICIAL_GAMES.forEach(og => {
      if (!st.games.some(g => g && (g.id === og.id || g.title === og.title))) st.games.push({ ...og });
    });
    if (st.outfit === 'fit_ribbon' || st.outfit === 'fit_shades' || st.outfit === 'fit_xmas' || st.outfit === 'xmas') st.outfit = 'basic';
    if (Array.isArray(st.ownedItems)) st.ownedItems = st.ownedItems.filter(id => id !== 'fit_ribbon' && id !== 'fit_shades' && id !== 'fit_xmas');
    return st;
  } catch (e) {
    return defaultState();
  }
}

function saveState(s) {
  try { localStorage.setItem(LS, JSON.stringify(s)); } catch (e) {}
  if (typeof sbSchedulePush === 'function') sbSchedulePush(s);
}

function curAvatarInfo(s) {
  s = s || (typeof S !== 'undefined' ? S : null);
  if (s && s.hair === 'ceo' && isLuxUnlocked(s)) return { full: CEO_AVATAR.full, face: CEO_AVATAR.face };
  const h = HAIR_STYLES.find(x => x.key === (s && s.hair));
  if (h) return { full: h.full, face: h.face };
  if (s && s.isChairman) return CHAIRMAN_AVATAR;
  if (s && (s.appointedRole === 'ceo' || s.appointedRole === 'exec') && s.gender === 'm') return { full: CEO_AVATAR.full, face: CEO_AVATAR.face };
  if (s && String(s.code) === '1031') return { full: JUNHUI_AVATAR.full, face: JUNHUI_AVATAR.face };
  if (s && (String(s.code) === '4841' || String(s.code) === '7724')) return { full: RINA_AVATAR.full, face: RINA_AVATAR.face };
  if (s && s.gender === 'm') {
    const m = HAIR_STYLES.find(x => x.key === 'm_down') || HAIR_STYLES[0];
    return { full: m.full, face: m.face };
  }
  return { full: HAIR_STYLES[0].full, face: HAIR_STYLES[0].face };
}

const OUTFIT_ACC = { fit_halo:'halo' };
function withAcc(path, outfit) {
  const acc = OUTFIT_ACC[outfit];
  if (!acc) return path;
  if (/char_ceo\.png|face_ceo\.png/.test(path)) return path;
  return path.replace(/\.png$/, '_' + acc + '.png');
}
function avatarSrc(s) {
  s = s || (typeof S !== 'undefined' ? S : null);
  if (s && s.customAvatar) return s.customAvatar;
  return withAcc(curAvatarInfo(s).face, s && s.outfit) + '?v=21';
}

function charSrc(s) {
  return withAcc(curAvatarInfo(s).full, s && s.outfit) + '?v=21';
}
const OUTFIT_OVERLAYS = { fit_halo:'😇' };

function y2kConvert(raw) {
  const map = { '안':'ㅇr', '녕':'녕', '하':'ㅎr', '세':'ㅅㅔ', '요':'요', '반':'ㅂrㄴ', '가':'ㄱr', '워':'워', '사':'ㅅr', '랑':'ㄹrㅇ', '해':'ㅎㅐ', '고':'ㄱㅗ', '마':'ㅁr', '좋':'ㅈㅗㅎ', '아':'ㅇr', '재':'ㅈㅐ', '미':'ㅁㅣ', '기':'ㄱㅣ', '분':'ㅂㅜㄴ', '최':'ㅊㅚ' };
  const out = [...raw].map(ch => map[ch] || ch).join('');
  return out ? `☆★ ${out} ★☆ ٩(ˊᗜˋ*)و` : '';
}

function toast(msg) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 1450);
}
