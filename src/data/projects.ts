// TODO: замени эти 3 карточки на свои реальные кейсы.
// Оставь картинки пустыми ('') там, где скриншота ещё нет — вместо картинки
// автоматически покажется плашка-заглушка (см. ImagePlaceholder.tsx).

export interface Project {
  number: string;
  name: string;
  category: string;
  col1Image1: string;
  col1Image2: string;
  col2Image: string;
  /** 'contain' shows the full image on a white backing (good for screenshots/diagrams).
   * Defaults to 'cover' (crops to fill, good for photos). */
  imagesFit?: 'cover' | 'contain';
  /** 'single' shows only col2Image, full width. Defaults to 'grid' (the usual 3-image layout). */
  layout?: 'grid' | 'single';
}

export const PROJECTS: Project[] = [
  {
    number: '01',
    name: 'Настройка и аудит рекламного кабинета',
    category: 'ИИ-агент',
    col1Image1: '/case1-metrics.png',
    col1Image2: '/case1-orders.png',
    col2Image: '/case1-funnel.png',
    imagesFit: 'contain',
  },
  {
    number: '02',
    name: 'ИИ-агент для ежедневной выгрузки отчётов',
    category: 'Автоматизация',
    col1Image1: '',
    col1Image2: '',
    col2Image: '/case2-ai-agent.png',
    layout: 'single',
  },
  {
    number: '03',
    name: 'Автоматизация Excel и Google таблиц через API ключ с использованием Клода',
    category: 'Автоматизация',
    col1Image1: '',
    col1Image2: '',
    col2Image: '/case3-diagram.png',
    imagesFit: 'contain',
    layout: 'single',
  },
];
