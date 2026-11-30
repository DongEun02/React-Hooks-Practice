import { createContext, type Dispatch } from 'react';
import { initialState, type EditorState } from '../editor';

export type EditorAction = { type: 'zoomIn' } | { type: 'addAsset' };

// state와 dispatch를 분리해도 state Context 자체의 구독 범위는 전체 상태다.
export const StateContext = createContext<EditorState>(initialState);
export const DispatchContext = createContext<Dispatch<EditorAction>>(() => {
  throw new Error('ContextProvider 안에서 사용하세요.');
});
