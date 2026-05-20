import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';

interface ChartProps {
  counts: Record<string, number>;
}

const keyNameMap: Record<string, string> = {
  'r': 'ㄱ(r)', 's': 'ㄴ(s)', 'e': 'ㄷ(e)', 'f': 'ㄹ(f)', 'a': 'ㅁ(a)',
  'q': 'ㅂ(q)', 't': 'ㅅ(t)', 'd': 'ㅇ(d)', 'w': 'ㅈ(w)', 
  'c': 'ㅊ(c)', 'z': 'ㅋ(z)', 'x': 'ㅌ(x)', 'v': 'ㅍ(v)', 'g': 'ㅎ(g)',
  'k': 'ㅏ(k)', 'o': 'ㅐ(o)', 'i': 'ㅑ(i)', 'j': 'ㅓ(j)', 'p': 'ㅔ(p)',
  'u': 'ㅕ(u)', 'h': 'ㅗ(h)', 'y': 'ㅛ(y)', 'n': 'ㅜ(n)', 'b': 'ㅠ(b)',
  'm': 'ㅡ(m)', 'l': 'ㅣ(l)', 'Shift': 'Shift', 'Space': 'Space', 'Enter': 'Enter'
};

export const Chart: React.FC<ChartProps> = ({ counts }) => {
  const data = Object.entries(counts)
    .filter(([, count]) => count > 0)
    .map(([key, count]) => ({
      key: keyNameMap[key] || key,
      count
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 20); // Top 20 limits so graph doesn't overflow

  return (
    <div style={{ width: '100%', height: 400, marginTop: '1rem', fontFamily: 'var(--sans)' }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis 
            dataKey="key" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#64748b', fontSize: 12 }} 
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#64748b', fontSize: 12 }} 
          />
          <Tooltip 
            cursor={{ fill: '#f1f5f9' }}
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
          />
          <Bar dataKey="count" radius={[6, 6, 0, 0]} animationDuration={1000}>
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill="#4f46e5" />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};