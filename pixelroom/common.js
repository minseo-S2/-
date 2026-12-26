const LS = 'pogeul_v3';
const DEMO = [
  { id: '1031', n: 'sky_blue_00', st: 'online', av: '👦', m: '오늘 기분 최고 ♪' },
  { id: '2287', n: '민지 minji_★', st: 'away', av: '🦊', m: '잠깐 자리 비웠어요' },
  { id: '5510', n: '현우 h_woo', st: 'game', av: '🐼', m: '미니게임 한 판 중' },
  { id: '7731', n: '유진 yujin_★', st: 'online', av: '🐱', m: '새 스티커 구경 중!' },
  { id: '9042', n: '별이 byeol_2', st: 'online', av: '🐻', m: '뽀글뽀글' }
];

function defaultState() {
  return {
    nick: '하늘하늘',
    code: '7724',
    status: '오늘 기분 최고 ♪',
    outfit: 'basic', // 'basic' | 'xmas'
    customAvatar: '', // dataURL when uploaded
    candy: 120,
    candyLog: [['가입 선물', 120]],
    friends: DEMO.slice(0, 4).map(f => ({ ...f })),
    notes: [
      { id: 1, dir: 'in', who: 'sky_blue_00', code: '1031', time: '오후 2:10', text: '야 픽셀룸 새로 열었어? 구경 가도 돼? ㅎㅎ', read: false },
      { id: 2, dir: 'in', who: '유진 yujin_★', code: '7731', time: '오후 1:42', text: '루돌프 옷 진짜 잘 어울린다! 나도 나중에 갈아입어야지', read: true },
      { id: 3, dir: 'out', who: 'sky_blue_00', code: '1031', time: '오후 2:12', text: '응응 놀러 와! 발자국도 남겨 줘', read: true }
    ],
    oneline: [
      ['sky_blue_00', '방가방가 단짝 맺었어요~'],
      ['유진 yujin_★', '픽셀룸 너무 귀여워 ♡']
    ],
    guestbook: [
      ['지훈', '놀러가기 타고 왔어요!'],
      ['은지', '아지트 꾸민 거 예쁘다']
    ],
    posts: [
      { t: '#Y2K 다이어리 꾸미기 팁', b: '별이 byeol_2', l: 18, like: 0, ic: '📒' },
      { t: '#추억의 폰트 공유', b: '별사탕요정', l: 14, like: 0, ic: 'Aa' },
      { t: '#뽀글톡 친구 코드 모음', b: 'sky_blue_00', l: 9, like: 0, ic: '🪪' },
      { t: '#픽셀룸 아지트 자랑', b: '민지 minji_★', l: 7, like: 0, ic: '🏠' }
    ]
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
  return (s && s.customAvatar) ? s.customAvatar : 'img/face_basic.png';
}

function charSrc(s) {
  return (s && s.outfit === 'xmas') ? 'img/char_xmas.png' : 'img/char_basic.png';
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
