import React from 'react';
import './Keyboard.css';

interface KeyboardProps {
  counts: Record<string, number>;
}

const LEFT_HAND_KEYS = new Set(['`', '1', '2', '3', '4', '5', 'q', 'w', 'e', 'r', 't', 'a', 's', 'd', 'f', 'g', 'z', 'x', 'c', 'v']);
const RIGHT_HAND_KEYS = new Set(['6', '7', '8', '9', '0', '-', '=', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\', 'h', 'j', 'k', 'l', ';', '\'', 'b', 'n', 'm', ',', '.', '/']);

const ROWS = [
  [
    { id: '`', label: '`', shiftLabel: '~', en: '`' },
    { id: '1', label: '1', shiftLabel: '!', en: '1' },
    { id: '2', label: '2', shiftLabel: '@', en: '2' },
    { id: '3', label: '3', shiftLabel: '#', en: '3' },
    { id: '4', label: '4', shiftLabel: '$', en: '4' },
    { id: '5', label: '5', shiftLabel: '%', en: '5' },
    { id: '6', label: '6', shiftLabel: '^', en: '6' },
    { id: '7', label: '7', shiftLabel: '&', en: '7' },
    { id: '8', label: '8', shiftLabel: '*', en: '8' },
    { id: '9', label: '9', shiftLabel: '(', en: '9' },
    { id: '0', label: '0', shiftLabel: ')', en: '0' },
    { id: '-', label: '-', shiftLabel: '_', en: '-' },
    { id: '=', label: '=', shiftLabel: '+', en: '=' },
  ],
  [
    { id: 'q', label: 'ㅂ', shiftLabel: 'ㅃ', en: 'Q' },
    { id: 'w', label: 'ㅈ', shiftLabel: 'ㅉ', en: 'W' },
    { id: 'e', label: 'ㄷ', shiftLabel: 'ㄸ', en: 'E' },
    { id: 'r', label: 'ㄱ', shiftLabel: 'ㄲ', en: 'R' },
    { id: 't', label: 'ㅅ', shiftLabel: 'ㅆ', en: 'T' },
    { id: 'y', label: 'ㅛ', en: 'Y' },
    { id: 'u', label: 'ㅕ', en: 'U' },
    { id: 'i', label: 'ㅑ', en: 'I' },
    { id: 'o', label: 'ㅐ', shiftLabel: 'ㅒ', en: 'O' },
    { id: 'p', label: 'ㅔ', shiftLabel: 'ㅖ', en: 'P' },
    { id: '[', label: '[', shiftLabel: '{', en: '[' },
    { id: ']', label: ']', shiftLabel: '}', en: ']' },
    { id: '\\', label: '\\', shiftLabel: '|', en: '\\' },
  ],
  [
    { id: 'a', label: 'ㅁ', en: 'A' },
    { id: 's', label: 'ㄴ', en: 'S' },
    { id: 'd', label: 'ㅇ', en: 'D' },
    { id: 'f', label: 'ㄹ', en: 'F' },
    { id: 'g', label: 'ㅎ', en: 'G' },
    { id: 'h', label: 'ㅗ', en: 'H' },
    { id: 'j', label: 'ㅓ', en: 'J' },
    { id: 'k', label: 'ㅏ', en: 'K' },
    { id: 'l', label: 'ㅣ', en: 'L' },
    { id: ';', label: ';', shiftLabel: ':', en: ';' },
    { id: '\'', label: '\'', shiftLabel: '"', en: '\'' },
    { id: 'Enter', label: 'Enter', en: '', isSpecial: true },
  ],
  [
    { id: 'Shift', label: 'Shift', en: '', isSpecial: true },
    { id: 'z', label: 'ㅋ', en: 'Z' },
    { id: 'x', label: 'ㅌ', en: 'X' },
    { id: 'c', label: 'ㅊ', en: 'C' },
    { id: 'v', label: 'ㅍ', en: 'V' },
    { id: 'b', label: 'ㅠ', en: 'B' },
    { id: 'n', label: 'ㅜ', en: 'N' },
    { id: 'm', label: 'ㅡ', en: 'M' },
    { id: ',', label: ',', shiftLabel: '<', en: ',' },
    { id: '.', label: '.', shiftLabel: '>', en: '.' },
    { id: '/', label: '/', shiftLabel: '?', en: '/' },
  ],
  [
    { id: 'Space', label: 'Space', en: '', isSpecial: true },
  ]
];

export const Keyboard: React.FC<KeyboardProps> = ({ counts }) => {
  const maxCount = Math.max(1, ...Object.values(counts));

  const getKeyStyle = (key: any) => {
    const actualId = key.id;
    const count = counts[actualId] || 0;
    
    // Left hand: Blue tint, Right hand: Green tint, Special: Gray tint
    let baseColorRGB = '79, 70, 229'; // Indigo fallback
    let defaultBg = '#ffffff';
    let defaultBorder = '#cbd5e1';

    if (LEFT_HAND_KEYS.has(key.id)) {
      baseColorRGB = '59, 130, 246'; // Blue
      defaultBg = '#f8fafc'; // slightly off-white to distinguish
      defaultBorder = '#cbd5e1';
    } else if (RIGHT_HAND_KEYS.has(key.id)) {
      baseColorRGB = '16, 185, 129'; // Emerald
      defaultBg = '#f8fafc'; 
      defaultBorder = '#cbd5e1';
    } else if (key.isSpecial) {
      baseColorRGB = '100, 116, 139'; // Slate
      defaultBg = '#f1f5f9';
      defaultBorder = '#cbd5e1';
    }

    if (count === 0) {
      return { backgroundColor: defaultBg, borderColor: defaultBorder };
    }
    
    const intensity = Math.min(1, count / maxCount);
    const opacity = 0.15 + (intensity * 0.85);
    
    return {
      backgroundColor: `rgba(${baseColorRGB}, ${opacity})`,
      color: opacity > 0.45 ? '#ffffff' : 'inherit',
      borderColor: `rgba(${baseColorRGB}, ${opacity + 0.2})`,
      boxShadow: `0 4px 0 rgba(${baseColorRGB}, ${opacity}), 0 4px 6px rgba(0,0,0,0.05)`
    };
  };

  const getKeyClass = (key: any) => {
    let className = 'keyboard-key';
    if (key.isSpecial) {
      className += ` key-${key.id}`;
    }
    return className;
  };

  return (
    <div className="keyboard-container">
      {ROWS.map((row, i) => (
        <div key={i} className={`keyboard-row row-${i}`}>
          {row.map(key => {
            const actualId = key.id;
            return (
              <div key={key.id} className={getKeyClass(key)} style={getKeyStyle(key)}>
                 <span className="key-hangul">{key.label}</span>
                 {key.shiftLabel && <span className="key-hangul-shift">{key.shiftLabel}</span>}
                 {key.en && key.en !== key.label && <span className="key-en">{key.en}</span>}
                 {counts[actualId] > 0 && <span className="key-count-badge">{counts[actualId]}</span>}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};
