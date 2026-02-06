import { create } from "zustand";

export type LayerType = "faction" | "ideology" | "none";

type StoreState = {
  selectedRegionId: string | null;
  hoveredRegionId: string | null;
  activeLayer: LayerType;
  isCommandOpen: boolean;
  setSelectedRegion: (id: string | null) => void;
  setHoveredRegion: (id: string | null) => void;
  setActiveLayer: (layer: LayerType) => void;
  openCommand: () => void;
  closeCommand: () => void;
};

export const useTnoStore = create<StoreState>((set) => ({
  selectedRegionId: null,
  hoveredRegionId: null,
  activeLayer: "none",
  isCommandOpen: false,
  setSelectedRegion: (id) => set({ selectedRegionId: id }),
  setHoveredRegion: (id) => set({ hoveredRegionId: id }),
  setActiveLayer: (layer) => set({ activeLayer: layer }),
  openCommand: () => set({ isCommandOpen: true }),
  closeCommand: () => set({ isCommandOpen: false })
}));
