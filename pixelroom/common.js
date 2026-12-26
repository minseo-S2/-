const LS = 'pogeul_v4';
const DEMO = [];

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
    users: [],         // [{id, pw, nick, gender, code}] - NO email/phone/real name!
    friends: [],
    notes: [],
    oneline: [],
    guestbook: [],
    boardPosts: [],    // [{id, cat, title, body, who, time, likes, like, comments:[{who,text,time}]}]
    prompts: []        // [{id, title, body, who, time, likes, like}]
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
