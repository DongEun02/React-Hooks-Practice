import ContextComparison from './context/ContextComparison';
import ZustandComparison from './zustand/ZustandComparison';
import './comparison.css';

export default function RenderComparison() {
  return (
    <main className="render-comparison">
      <h1>Context + reducer vs Zustand</h1>
      <p>
        각 카드의 확대 버튼을 누르고, 에셋 목록의 업데이트 횟수를 비교하세요.
      </p>
      <p>
        처음 마운트는 제외하고 Profiler가 확인한 업데이트 커밋을 셉니다. 개발
        서버에서 실습하세요.
      </p>
      <div className="comparison-columns">
        <ContextComparison />
        <ZustandComparison />
      </div>
      <p>
        에셋 추가도 눌러보세요. Zustand에서는 에셋 목록만, Context에서는 두 영역
        모두 업데이트됩니다.
      </p>
      <p>
        이 실험은 구독 범위 비교입니다. Context를 상태별로 나누면 결과가
        달라지며, 횟수만으로 성능 우열을 판단하지 않습니다.
      </p>
      <button type="button" onClick={() => window.location.reload()}>
        새로고침으로 실험 초기화
      </button>
    </main>
  );
}
