const HANGUL_START = 0xAC00;
const HANGUL_END = 0xD7A3;

// 2-Beolshik mapping
const CHOSEONG = [
  ['r'], ['r', 'Shift'], ['s'], ['e'], ['e', 'Shift'], ['f'], ['a'], ['q'], ['q', 'Shift'], ['t'], ['t', 'Shift'], ['d'], ['w'], ['w', 'Shift'], ['c'], ['z'], ['x'], ['v'], ['g']
];

const JUNGSEONG = [
  ['k'], ['o'], ['i'], ['o', 'Shift'], ['j'], ['p'], ['u'], ['p', 'Shift'], ['h'], ['h', 'k'], ['h', 'o'], ['h', 'l'], ['y'], ['n'], ['n', 'j'], ['n', 'p'], ['n', 'l'], ['b'], ['m'], ['m', 'l'], ['l']
];

const JONGSEONG = [
  [], // 0: no jongseong
  ['r'], ['r', 'Shift'], ['r', 't'], ['s'], ['s', 'w'], ['s', 'g'], ['e'], ['f'], ['f', 'r'], ['f', 'a'], ['f', 'q'], ['f', 't'], ['f', 'x'], ['f', 'v'], ['f', 'g'], ['a'], ['q'], ['q', 't'], ['t'], ['t', 'Shift'], ['d'], ['w'], ['c'], ['z'], ['x'], ['v'], ['g']
];

const COMPAT_JAMO_MAP: Record<string, string[]> = {
  'ㄱ': ['r'], 'ㄲ': ['r', 'Shift'], 'ㄳ': ['r', 't'], 'ㄴ': ['s'], 'ㄵ': ['s', 'w'], 'ㄶ': ['s', 'g'],
  'ㄷ': ['e'], 'ㄸ': ['e', 'Shift'], 'ㄹ': ['f'], 'ㄺ': ['f', 'r'], 'ㄻ': ['f', 'a'], 'ㄼ': ['f', 'q'],
  'ㄽ': ['f', 't'], 'ㄾ': ['f', 'x'], 'ㄿ': ['f', 'v'], 'ㅀ': ['f', 'g'], 'ㅁ': ['a'], 'ㅂ': ['q'],
  'ㅃ': ['q', 'Shift'], 'ㅄ': ['q', 't'], 'ㅅ': ['t'], 'ㅆ': ['t', 'Shift'], 'ㅇ': ['d'], 'ㅈ': ['w'],
  'ㅉ': ['w', 'Shift'], 'ㅊ': ['c'], 'ㅋ': ['z'], 'ㅌ': ['x'], 'ㅍ': ['v'], 'ㅎ': ['g'],
  'ㅏ': ['k'], 'ㅐ': ['o'], 'ㅑ': ['i'], 'ㅒ': ['o', 'Shift'], 'ㅓ': ['j'], 'ㅔ': ['p'],
  'ㅕ': ['u'], 'ㅖ': ['p', 'Shift'], 'ㅗ': ['h'], 'ㅘ': ['h', 'k'], 'ㅙ': ['h', 'o'], 'ㅚ': ['h', 'l'],
  'ㅛ': ['y'], 'ㅜ': ['n'], 'ㅝ': ['n', 'j'], 'ㅞ': ['n', 'p'], 'ㅟ': ['n', 'l'], 'ㅠ': ['b'],
  'ㅡ': ['m'], 'ㅢ': ['m', 'l'], 'ㅣ': ['l']
};

const SHIFTED_SYMBOLS: Record<string, string> = {
  '~': '`',
  '!': '1', '@': '2', '#': '3', '$': '4', '%': '5', '^': '6', '&': '7', '*': '8', '(': '9', ')': '0',
  '_': '-', '+': '=',
  '{': '[', '}': ']', '|': '\\',
  ':': ';', '"': "'",
  '<': ',', '>': '.', '?': '/'
};

export function getKeystrokes(text: string): Record<string, number> {
  const counts: Record<string, number> = {};

  const addKeys = (keys: string[]) => {
    for (const key of keys) {
      counts[key] = (counts[key] || 0) + 1;
    }
  };

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const code = char.charCodeAt(0);

    if (code >= HANGUL_START && code <= HANGUL_END) {
      const offset = code - HANGUL_START;
      const jongseongIdx = offset % 28;
      const jungseongIdx = Math.floor((offset % (21 * 28)) / 28);
      const choseongIdx = Math.floor(offset / (21 * 28));

      addKeys(CHOSEONG[choseongIdx]);
      addKeys(JUNGSEONG[jungseongIdx]);
      if (jongseongIdx > 0) {
        addKeys(JONGSEONG[jongseongIdx]);
      }
    } else if (COMPAT_JAMO_MAP[char]) {
      addKeys(COMPAT_JAMO_MAP[char]);
    } else if (/[a-zA-Z]/.test(char)) {
      if (char === char.toUpperCase()) {
        addKeys(['Shift', char.toLowerCase()]);
      } else {
        addKeys([char.toLowerCase()]);
      }
    } else if (SHIFTED_SYMBOLS[char]) {
      addKeys(['Shift', SHIFTED_SYMBOLS[char]]);
    } else if (char === ' ' || char === '\u00A0') {
      addKeys(['Space']);
    } else if (char === '\n') {
      addKeys(['Enter']);
    } else {
      // Record raw character for unshifted symbols or numbers
      addKeys([char.toLowerCase()]);
    }
  }

  return counts;
}
