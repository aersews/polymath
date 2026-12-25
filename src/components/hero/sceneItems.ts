export type SceneItemId = 'apps' | 'websites' | 'ai' | 'design';

export interface SceneItemConfig {
  id: SceneItemId;
  label: string;
  targetId: string;
  href: string;
  position: readonly [number, number, number];
  boxSize: readonly [number, number, number];
}

export const SCENE_ITEMS: readonly SceneItemConfig[] = [
  {
    id: 'apps',
    label: 'Apps',
    targetId: 'service-app',
    href: '/#service-app',
    position: [-1.45, 0.82, 0],
    boxSize: [1.05, 1.48, 0.36],
  },
  {
    id: 'websites',
    label: 'Websites',
    targetId: 'service-website',
    href: '/#service-website',
    position: [1.45, 0.82, 0],
    boxSize: [1.62, 1.18, 0.34],
  },
  {
    id: 'ai',
    label: 'AI',
    targetId: 'service-ai',
    href: '/#service-ai',
    position: [-1.45, -0.82, 0],
    boxSize: [1.32, 1.32, 0.65],
  },
  {
    id: 'design',
    label: 'Design',
    targetId: 'service-design',
    href: '/#service-design',
    position: [1.45, -0.82, 0],
    boxSize: [1.46, 1.32, 0.36],
  },
];
