/**
 * 요구사항
- 입력 문구를 저장하는 state는 하나만 사용하세요.
- 입력창에는 최신 값을, 미리보기에는 지연된 값을 연결하세요.
- 두 값이 다르면 “미리보기 갱신 중…”을 표시하세요.
- 갱신 중에는 기존 미리보기를 유지하고 투명도를 0.5로 낮추세요. 완료되면 1로 복구하세요.
- useTransition, useEffect, 타이머는 사용하지 마세요.
 */

// CardPreview.tsx
import { memo } from 'react';

export const CardPreview = memo(function CardPreview({
  text,
}: {
  text: string;
}) {
  return (
    <ul>
      {Array.from({ length: 300 }, (_, index) => (
        <SlowCard key={index} text={text} index={index} />
      ))}
    </ul>
  );
});

function SlowCard({ text, index }: { text: string; index: number }) {
  // 연습용 지연
  const start = performance.now();
  while (performance.now() - start < 1) {}

  return (
    <li>
      카드 {index + 1}: {text || '문구를 입력하세요'}
    </li>
  );
}

import { useState, useDeferredValue } from 'react';

// PhraseEditor.tsx
export default function PhraseEditor() {
  const [text, setText] = useState('');
  const defferdValue = useDeferredValue(text);
  const isSame = text === defferdValue;

  return (
    <main>
      <h1>카드 문구 편집기</h1>

      <label htmlFor="phrase">문구</label>

      <input
        id="phrase"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <p>현재 입력: {text}</p>

      {!isSame && <p role="status">미리보기 갱신 중…</p>}

      <div style={{ opacity: isSame ? 1 : 0.5 }}>
        <CardPreview text={defferdValue} />
      </div>
    </main>
  );
}
