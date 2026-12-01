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
