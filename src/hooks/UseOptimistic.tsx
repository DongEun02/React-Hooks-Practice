/**
 요구사항
1. 확정 목록은 useState, 화면에 표시할 목록은 useOptimistic으로 관리하세요.
2. useOptimistic의 reducer는 전달받은 ID의 북마크를 제외한 새 배열을 반환해야 합니다.
3. 낙관적 삭제와 API 요청은 useTransition의 startTransition 안에서 실행하세요.
4. 성공하면 확정 목록에서도 해당 항목을 제거하세요.
5. 실패하면 확정 목록을 유지하고 오류 메시지를 표시하세요. 직접 항목을 다시 추가하지 마세요.
6. 요청 중에는 모든 삭제 버튼을 비활성화하고 “삭제 중…”을 표시하세요.
7. 새 요청을 시작할 때 이전 오류 메시지를 지우세요.
 */

// api.ts
export async function deleteBookmark(id: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  if (id === 2) {
    throw new Error('북마크를 삭제하지 못했습니다.');
  }
}

// BookmarkManager.tsx

import { useState, useOptimistic, useTransition } from 'react';

type Bookmark = {
  id: number;
  title: string;
};

const initialBookmarks: Bookmark[] = [
  { id: 1, title: 'React 공식 문서' },
  { id: 2, title: '삭제 실패 테스트' },
  { id: 3, title: 'TypeScript 핸드북' },
];

export default function BookmarkManager() {
  const [bookmark, setBookmark] = useState<Bookmark[]>(initialBookmarks);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const [optimistic, dispatchOptimistic] = useOptimistic(
    bookmark,
    (currentItems, removeId) => {
      return currentItems.filter((item) => item.id !== removeId);
    },
  );

  function handleDelete(id: number) {
    setError(null);

    startTransition(async () => {
      dispatchOptimistic(id);

      try {
        await deleteBookmark(id);

        setBookmark((prev) => prev.filter((item) => item.id !== id));
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : '삭제 중 오류가 발생했습니다.',
        );
      }
    });
  }

  return (
    <section>
      <h1>북마크</h1>

      {isPending && <p role="status">삭제 중…</p>}

      {error && <p role="alert">{error}</p>}

      <ul>
        {optimistic.map((item) => {
          return (
            <li key={item.id}>
              <span>{item.title}</span>

              <button
                onClick={() => handleDelete(item.id)}
                disabled={isPending}
              >
                삭제
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
