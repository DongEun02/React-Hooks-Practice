# React 실습 저장소

React Hook을 학습하고, 여러 Hook을 조합한 구현 과제와 상태 관리 비교 실험을 진행하는 저장소입니다. React, TypeScript, Vite를 사용합니다.

## 시작하기

Node.js와 npm이 설치된 환경에서 실행합니다.

```sh
npm install
npm run dev
```

터미널에 표시되는 로컬 주소로 접속합니다.

## 프로젝트 구조

```text
src/
├── hooks/                 # Hook별 학습 예제
├── practice/              # 여러 Hook을 조합하는 구현 과제
├── state-management/      # 상태 관리 라이브러리 학습
│   ├── context/
│   ├── zustand/
│   ├── ReactBaseline.tsx
│   ├── RenderComparison.tsx
│   ├── Measured.tsx
│   ├── editor.ts
│   └── comparison.css
├── assets/
├── App.tsx                # 실행할 실습 컴포넌트 연결
└── main.tsx               # 앱 진입점
```

## 화면 실행하기

현재 `src/App.tsx`는 빈 `<main>`을 렌더링합니다. 확인하려는 실습 컴포넌트를 가져와 연결하세요. 닉네임 설정 과제는 다음과 같이 실행합니다.

```tsx
import './App.css';
import NicknameForm from './practice/SetNickname';

function App() {
  return (
    <main>
      <NicknameForm />
    </main>
  );
}

export default App;
```

다른 예제를 실행하려면 import 경로와 렌더링할 컴포넌트를 바꿉니다. 상태 관리 비교 화면은 `./state-management/RenderComparison`의 기본 내보내기를 사용합니다.

## Hook별 학습 예제

| 파일                                                                                     | 학습 주제                         | 실습 내용                                                       |
| ---------------------------------------------------------------------------------------- | --------------------------------- | --------------------------------------------------------------- |
| [UseRef.tsx](src/hooks/UseRef.tsx)                                                       | `useRef`, `useState`, `useEffect` | 입력창 포커스, 메모 저장, 타이머 취소와 정리                    |
| [UseContext.tsx](src/hooks/UseContext.tsx)                                               | `useContext`, `useReducer`        | 장바구니 상태와 dispatch 분리, 수량 변경, 삭제, 전체 비우기     |
| [CustomHook.tsx](src/hooks/CustomHook.tsx)                                               | 커스텀 Hook                       | 페이지 표시 상태를 구독하는 `usePageVisibility` 재사용          |
| [UseActionState.tsx](src/hooks/UseActionState.tsx)                                       | `useActionState`                  | 닉네임 폼 검증, 비동기 등록, 결과 메시지와 제출 상태 관리       |
| [UseTransition.tsx](src/hooks/UseTransition.tsx)                                         | `useTransition`                   | 입력값과 검색어를 분리하고 검색 결과 갱신을 Transition으로 처리 |
| [UseDeferredValue.tsx](src/hooks/UseDeferredValue.tsx)                                   | `useDeferredValue`                | 입력값에 대한 미리보기 갱신 지연과 진행 상태 표시               |
| [UseOptimistic.tsx](src/hooks/UseOptimistic.tsx)                                         | `useOptimistic`, `useTransition`  | 북마크 낙관적 삭제, 실패 시 복구와 오류 표시                    |
| [UseSyncExternalStore-Notification.tsx](src/hooks/UseSyncExternalStore-Notification.tsx) | `useSyncExternalStore`            | 외부 알림 store 구독, 알림 추가와 읽음 처리                     |
| [UseSyncExternalStore-Resize.tsx](src/hooks/UseSyncExternalStore-Resize.tsx)             | `useSyncExternalStore`            | 화면 크기 구독, 스냅샷 캐시, 이벤트 리스너 공유와 정리          |

## 구현 과제

여러 Hook을 조합해 요구사항에 맞는 기능을 구현합니다. 쉬운 과제부터 시작해 점차 난이도를 높입니다.

| 파일                                            | 사용 Hook                         | 구현 내용                                                                          |
| ----------------------------------------------- | --------------------------------- | ---------------------------------------------------------------------------------- |
| [SetNickname.tsx](src/practice/SetNickname.tsx) | `useState`, `useRef`, `useEffect` | 최초 포커스, 닉네임 목록 저장, 빈 입력 시 저장 비활성화, 전체 초기화와 포커스 복귀 |

## 상태 관리 비교

| 파일                                                              | 실험 내용                                                           |
| ----------------------------------------------------------------- | ------------------------------------------------------------------- |
| [ReactBaseline.tsx](src/state-management/ReactBaseline.tsx)       | `useState`로 선택한 에셋을 관리하고 props로 목록과 속성 패널에 전달 |
| [RenderComparison.tsx](src/state-management/RenderComparison.tsx) | Context + reducer와 Zustand의 구독 범위에 따른 업데이트 비교        |

비교 화면은 개발 서버에서 실행합니다. 각 카드의 `확대 +10%`와 `에셋 추가` 버튼을 누르고 에셋 목록과 확대 비율의 업데이트 횟수를 확인하세요. `Measured.tsx`에서 최초 마운트를 제외하고 `Profiler`가 확인한 업데이트 커밋을 셉니다.

이 실험의 Context 구현은 상태 전체를 하나의 Context로 제공하고, Zustand 구현은 selector로 필요한 값만 구독합니다. Context를 상태별로 나누면 결과가 달라질 수 있으며, 업데이트 횟수만으로 성능 우열을 판단하지 않습니다.

## 학습 방법

1. 학습 예제나 구현 과제를 선택하고 요구사항을 확인합니다.
2. 직접 구현한 컴포넌트를 `src/App.tsx`에 연결합니다.
3. 브라우저에서 정상 동작과 빈 입력, 반복 조작, 초기화 등의 상황을 확인합니다.
4. 아래 명령으로 린트와 TypeScript 검사 및 빌드를 실행합니다.

```sh
npm run lint
npm run build
```

실습 코드는 학습 중인 상태이며, 일부 파일에는 미완성 구현이나 타입 오류가 남아 있을 수 있습니다. `build`는 전체 TypeScript 프로젝트를 검사하므로 화면에 연결하지 않은 파일의 오류도 확인해야 합니다.

빌드 결과는 `npm run preview`로 확인할 수 있습니다.
