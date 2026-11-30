import { useState } from 'react';

type Asset = {
  id: string;
  name: string;
  x: number;
  y: number;
};

const initialAssets: Asset[] = [
  { id: 'tree', name: '나무', x: 40, y: 80 },
  { id: 'rock', name: '바위', x: 160, y: 120 },
  { id: 'chest', name: '보물상자', x: 240, y: 60 },
];

function AssetList({
  assets,
  selectedId,
  onSelect,
}: {
  assets: Asset[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <section aria-labelledby="asset-list-title">
      <h2 id="asset-list-title">에셋 목록</h2>
      <ul>
        {assets.map((asset) => (
          <li key={asset.id}>
            <button
              type="button"
              aria-pressed={selectedId === asset.id}
              onClick={() => onSelect(asset.id)}
            >
              {asset.name}{selectedId === asset.id ? ' (선택됨)' : ''}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function AssetProperties({ asset }: { asset: Asset | undefined }) {
  return (
    <section aria-labelledby="asset-properties-title">
      <h2 id="asset-properties-title">속성 패널</h2>
      {asset ? (
        <dl>
          <dt>이름</dt>
          <dd>{asset.name}</dd>
          <dt>X 좌표</dt>
          <dd>{asset.x}</dd>
          <dt>Y 좌표</dt>
          <dd>{asset.y}</dd>
        </dl>
      ) : (
        <p>목록에서 에셋을 선택하세요.</p>
      )}
    </section>
  );
}

export default function ReactBaseline() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedAsset = initialAssets.find((asset) => asset.id === selectedId);

  return (
    <main>
      <h1>상태 관리 비교 실습 — React 기본 상태</h1>
      <AssetList
        assets={initialAssets}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
      <AssetProperties asset={selectedAsset} />
    </main>
  );
}
