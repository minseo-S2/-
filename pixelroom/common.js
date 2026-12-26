const LS = 'pogeul_v4';
const DEMO = [];


const CARD_RANKS = [
  { key:'elem',   min:0,   card:'학생증', org:'별빛초',    label:'초딩',  sub:'1학년 꿈나무',   bg:'#fffdf2', border:'#f0b84b', accent:'#a66a00' },
  { key:'mid',    min:5,   card:'학생증', org:'별빛중',    label:'중딩',  sub:'2학년 질풍노도', bg:'#f2fff6', border:'#4eb878', accent:'#196b3b' },
  { key:'high',   min:15,  card:'학생증', org:'별빛고',    label:'고딩',  sub:'3학년 반짝반짝', bg:'#f8f3ff', border:'#9f7be0', accent:'#4d2b99' },
  { key:'univ',   min:35,  card:'학생증', org:'별빛대',    label:'대딩',  sub:'캠퍼스 새내기',   bg:'#f0f8ff', border:'#539be0', accent:'#1b4e8f' },
  { key:'alba',   min:60,  card:'명찰',   org:'별빛카페',  label:'알바생', sub:'열일하는 크루',  bg:'#fff5f0', border:'#eb8752', accent:'#994010' },
  { key:'worker', min:100, card:'사원증', org:'별빛그룹',  label:'회사원', sub:'신입 직장인',    bg:'#f3f7fa', border:'#4d6e8a', accent:'#1c3b57' },
  { key:'lead',   min:160, card:'사원증', org:'별빛그룹',  label:'팀장',   sub:'핵심 에이스',    bg:'#eef2ff', border:'#5268c9', accent:'#1e328a' },
  { key:'exec',   min:250, card:'출입증', org:'별빛그룹',  label:'임원',   sub:'본사 임원진',    bg:'#f5f2ff', border:'#6a4bc4', accent:'#321a7a' },
  { key:'ceo',    min:400, card:'대표증', org:'별빛그룹',  label:'사장',   sub:'최고 경영자',    bg:'#fff7e8', border:'#d49a24', accent:'#7a5200' }
];
const CHAIRMAN_RANK = { key:'chair', min:99999, card:'회장증', org:'별빛그룹', label:'👑 회장', sub:'창립자 · 영구 VIP', bg:'linear-gradient(135deg,#fff9db,#ffe58f)', border:'#c48a0a', accent:'#784d00' };

function getCardRank(s){
  if (s && s.isChairman) return { cur: CHAIRMAN_RANK, next: null, likes: s.totalLikes || 0, pct: 100 };
  const likes = (s && typeof s.totalLikes === 'number') ? s.totalLikes : 0;
  let idx = 0;
  for (let i = 0; i < CARD_RANKS.length; i++){
    if (likes >= CARD_RANKS[i].min) idx = i;
  }
  const cur = CARD_RANKS[idx];
  const next = CARD_RANKS[idx + 1] || null;
  const pct = next ? Math.min(100, Math.round(((likes - cur.min) / (next.min - cur.min)) * 100)) : 100;
  return { cur, next, likes, pct };
}

function defaultState() {
  return {
    loggedIn: false,
    userId: '',
    nick: '게스트',
    code: '----',
    status: '반가워요 ♪',
    gender: 'f',       // 'f' | 'm'
    outfit: 'basic',   // 'basic' | 'xmas' (for female)
    customAvatar: '',
    candy: 0,
    candyLog: [],
    totalLikes: 0,
    isChairman: false,
    users: [],         // [{id, pw, nick, gender, code}] - NO email/phone/real name!
    friends: [],
    notes: [],
    oneline: [],
    guestbook: [],
    boardPosts: [],    // [{id, cat, title, body, who, time, likes, like, comments:[{who,text,time}]}]
    prompts: [],
    games: []        // [{id, title, body, who, time, likes, like}]
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(LS);
    if (!raw) return defaultState();
    const s = JSON.parse(raw);
    return Object.assign(defaultState(), s);
  } catch (e) {
    return defaultState();
  }
}

function saveState(s) {
  try { localStorage.setItem(LS, JSON.stringify(s)); } catch (e) {}
}

function avatarSrc(s) {
  if (s && s.customAvatar) return s.customAvatar;
  return (s && s.gender === 'm') ? 'img/face_male.png' : 'img/face_basic.png';
}

function charSrc(s) {
  if (s && s.gender === 'm') return 'img/char_male.png';
  return (s && s.outfit === 'xmas') ? 'img/char_xmas.png' : 'img/char_basic.png';
}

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
