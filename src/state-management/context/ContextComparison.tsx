import { useContext } from 'react';
import Measured from '../Measured';
import ContextProvider from './ContextProvider';
import { DispatchContext, StateContext } from './editorContext';

function ContextAssets() {
  const { assets } = useContext(StateContext);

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

function ContextZoom() {
  const { zoom } = useContext(StateContext);

  return (
    <Measured title="확대 비율">
      <p>{zoom}%</p>
    </Measured>
  );
}

function ContextControls() {
  const dispatch = useContext(DispatchContext);

  return (
    <div className="comparison-controls">
      <button type="button" onClick={() => dispatch({ type: 'zoomIn' })}>
        확대 +10%
      </button>
      <button type="button" onClick={() => dispatch({ type: 'addAsset' })}>
        에셋 추가
      </button>
    </div>
  );
}

export default function ContextComparison() {
  return (
    <section className="comparison-card" aria-label="Context 실험">
      <h2>Context + reducer</h2>
      <p>하나의 state Context. dispatch는 별도 Context로 분리.</p>
      <ContextProvider>
        <ContextControls />
        <ContextAssets />
        <ContextZoom />
      </ContextProvider>
    </section>
  );
}
