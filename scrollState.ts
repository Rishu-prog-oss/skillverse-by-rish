import type { CategoryKey } from "./data";

export interface SceneState {
  /** 0..1 progress across the whole page, driven by GSAP ScrollTrigger */
  progress: number;
  /** Currently active/selected category, or null */
  activeCategory: CategoryKey | null;
  /** Mouse/touch parallax target, -1..1 */
  pointer: { x: number; y: number };
  reduceMotion: boolean;
}

export const sceneState: SceneState = {
  progress: 0,
  activeCategory: null,
  pointer: { x: 0, y: 0 },
  reduceMotion: false,
};

type Listener = () => void;
const listeners = new Set<Listener>();

export function subscribeSceneState(fn: Listener) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setActiveCategory(cat: CategoryKey | null) {
  sceneState.activeCategory = cat;
  listeners.forEach((fn) => fn());
}
