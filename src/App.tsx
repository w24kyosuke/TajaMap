import { useState, useMemo } from 'react'
import './App.css'
import { getKeystrokes } from './utils/hangul'
import { Keyboard } from './components/Keyboard'
import { Chart } from './components/Chart'

const DEFAULT_TEXT = '동해 물과 백두산이 마르고 닳도록 하느님이 보우하사 우리나라 만세.\n무궁화 삼천리 화려 강산 대한 사람 대한으로 길이 보전하세.';

const LEFT_HAND_KEYS = new Set(['q', 'w', 'e', 'r', 't', 'a', 's', 'd', 'f', 'g', 'z', 'x', 'c', 'v', '1', '2', '3', '4', '5', '`']);
const RIGHT_HAND_KEYS = new Set(['y', 'u', 'i', 'o', 'p', 'h', 'j', 'k', 'l', 'b', 'n', 'm', '6', '7', '8', '9', '0', '-', '=', '[', ']', '\\', ';', '\'', ',', '.', '/']);

function App() {
  const [text, setText] = useState('')

  // If text is empty, we analyze the DEFAULT_TEXT so the user can immediately see the features
  const activeText = text || DEFAULT_TEXT;

  const counts = useMemo(() => {
    return getKeystrokes(activeText)
  }, [activeText])

  const stats = useMemo(() => {
    let left = 0;
    let right = 0;
    let total = 0;
    for (const [key, count] of Object.entries(counts)) {
      if (LEFT_HAND_KEYS.has(key)) left += count;
      if (RIGHT_HAND_KEYS.has(key)) right += count;
      total += count;
    }
    const lrTotal = left + right;
    return {
      total,
      leftPct: lrTotal > 0 ? Math.round((left / lrTotal) * 100) : 0,
      rightPct: lrTotal > 0 ? Math.round((right / lrTotal) * 100) : 0,
    };
  }, [counts])

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="title">TajaMap</h1>
        <p className="subtitle">ハングルタイピング・ヒートマップ＆ストローク分析</p>
      </header>

      <div className="tutorial-box">
        <h3>💡 このアプリについて</h3>
        <p>TajaMap（タジャマップ）は、韓国語の文章を入力した際に<strong>「2ボル式キーボードのどのキーを何回打つか」</strong>を可視化する分析ツールです。</p>
        <ul>
          <li><strong>ヒートマップ:</strong> よく使うキーが赤くハイライトされ、運指のクセがひと目で分かります。</li>
          <li><strong>左右の割合:</strong> 子音（左手）と母音（右手）のタイピング比率をグラフ化します。</li>
          <li><strong>ストローク頻度:</strong> 全キーの使用回数を棒グラフでランキング表示します。</li>
        </ul>
        <p style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: '#64748b', marginBottom: 0 }}>
          ※下のテキストボックスに好きな韓国語を入力すると、リアルタイムで分析が始まります。
        </p>
      </div>

      <section className="input-section">
        <div className="input-controls">
          <span className="input-hint">テキストを入力すると分析が始まります</span>
          <button 
            onClick={() => setText('')}
            className="btn btn-clear"
            disabled={!text}
          >
            クリア
          </button>
        </div>
        <textarea
          className="text-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={DEFAULT_TEXT}
        />
      </section>

      {Object.keys(counts).length > 0 && (
        <div className="results-grid">
          
          <div className="stats-row">
            <div className="stat-card">
              <span className="stat-label">総タイプ数</span>
              <span className="stat-value">{stats.total} <small>keys</small></span>
            </div>
            <div className="stat-card">
              <span className="stat-label">左手 (子音)</span>
              <span className="stat-value">{stats.leftPct}%</span>
              <div className="progress-bar"><div className="progress-fill left" style={{width: `${stats.leftPct}%`}}></div></div>
            </div>
            <div className="stat-card">
              <span className="stat-label">右手 (母音)</span>
              <span className="stat-value">{stats.rightPct}%</span>
              <div className="progress-bar"><div className="progress-fill right" style={{width: `${stats.rightPct}%`}}></div></div>
            </div>
          </div>

          <section className="card">
            <h2>キーボードヒートマップ</h2>
            <Keyboard counts={counts} />
          </section>

          <section className="card">
            <h2>キーストローク頻度</h2>
            <Chart counts={counts} />
          </section>
        </div>
      )}
    </div>
  )
}

export default App
