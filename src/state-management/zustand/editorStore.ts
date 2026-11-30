import { create } from 'zustand';
import { initialState, type EditorState } from '../editor';

type EditorStore = EditorState & {
  zoomIn: () => void;
  addAsset: () => void;
};

export const useEditorStore = create<EditorStore>((set) => ({
  ...initialState,
  zoomIn: () => set((state) => ({ zoom: state.zoom + 10 })),
  addAsset: () =>
    set((state) => ({
      assets: [...state.assets, `에셋 ${state.assets.length + 1}`],
    })),
}));
