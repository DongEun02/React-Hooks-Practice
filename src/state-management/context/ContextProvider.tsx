import { useReducer, type ReactNode } from 'react';
import { initialState, type EditorState } from '../editor';
import { DispatchContext, StateContext, type EditorAction } from './editorContext';

function editorReducer(state: EditorState, action: EditorAction): EditorState {
  switch (action.type) {
    case 'zoomIn':
      return { ...state, zoom: state.zoom + 10 };
    case 'addAsset':
      return {
        ...state,
        assets: [...state.assets, `에셋 ${state.assets.length + 1}`],
      };
  }
}

export default function ContextProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(editorReducer, initialState);

  return (
    <DispatchContext value={dispatch}>
      <StateContext value={state}>{children}</StateContext>
    </DispatchContext>
  );
}
