import Measured from '../Measured';
import { useEditorStore } from './editorStore';

function ZustandAssets() {
  const assets = useEditorStore((state) => state.assets);

  return (
    <Measured title="에셋 목록">
      <ul>
        {assets.map((asset) => (
          <li key={asset}>{asset}</li>
        ))}
      </ul>
    </Measured>
  );
}

function ZustandZoom() {
  const zoom = useEditorStore((state) => state.zoom);

  return (
    <Measured title="확대 비율">
      <p>{zoom}%</p>
    </Measured>
  );
}

function ZustandControls() {
  const zoomIn = useEditorStore((state) => state.zoomIn);
  const addAsset = useEditorStore((state) => state.addAsset);

  return (
    <div className="comparison-controls">
      <button type="button" onClick={zoomIn}>
        확대 +10%
      </button>
      <button type="button" onClick={addAsset}>
        에셋 추가
      </button>
    </div>
  );
}

export default function ZustandComparison() {
  return (
    <section className="comparison-card" aria-label="Zustand 실험">
      <h2>Zustand</h2>
      <p>하나의 store. 각 컴포넌트가 필요한 값만 selector로 구독.</p>
      <ZustandControls />
      <ZustandAssets />
      <ZustandZoom />
    </section>
  );
}
