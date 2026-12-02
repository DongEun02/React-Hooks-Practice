/**
 * 요구사항
- 입력창을 제어하는 input과 결과를 검색하는 query를 별도 state로 관리하세요.
- input은 일반 업데이트, query는 Transition 업데이트로 처리하세요.
- isPending이 true이면 “검색 결과 갱신 중…”을 표시하세요.
- 갱신 중에도 기존 결과 목록을 유지하세요.
- 검색 중에도 입력창을 계속 사용할 수 있어야 합니다.
- 타이머나 async/await는 사용하지 마세요.
 */

// ProductResults.tsx
import { memo } from 'react';

const products = Array.from({ length: 500 }, (_, index) => ({
  id: index,
  name: `${['키보드', '마우스', '모니터'][index % 3]} ${index}`,
}));

export const ProductResults = memo(function ProductResults({
  query,
}: {
  query: string;
}) {
  const filtered = products.filter((product) => product.name.includes(query));

  return (
    <section>
      <p>검색 결과: {filtered.length}개</p>
      <ul>
        {filtered.map((product) => (
          <SlowProduct key={product.id} name={product.name} />
        ))}
      </ul>
    </section>
  );
});

function SlowProduct({ name }: { name: string }) {
  // 연습용 지연: 실제 서비스에는 사용하지 않음
  const start = performance.now();
  while (performance.now() - start < 1) {}

  return <li>{name}</li>;
}

// ProductSearch.tsx

import { useState, useTransition } from 'react';

export default function ProductSearch() {
  const [text, setText] = useState('');
  const [query, setQuery] = useState('');
  const [isPending, startTransition] = useTransition();

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setText(event.target.value);
    startTransition(() => {
      setQuery(event.target.value);
    });
  }

  return (
    <main>
      <h1>상품 검색</h1>

      <label htmlFor="search">상품명</label>

      {/* TODO: input state와 변경 이벤트 연결 */}
      <input id="search" type="search" onChange={handleChange} value={text} />

      {/* TODO: Transition 진행 중에만 표시 */}
      {isPending && <p role="status">검색 결과 갱신 중…</p>}

      {/* TODO: 검색 결과에 사용하는 query 전달 */}
      <ProductResults query={query} />
    </main>
  );
}
