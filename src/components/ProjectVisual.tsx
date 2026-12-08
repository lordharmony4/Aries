import Image from 'next/image';
import type { Project } from '@/data/projects';

export function ProjectVisual({ visual, priority = false }: { visual: Project['visual']; priority?: boolean }) {
  return (
    <Image
      className="vis"
      src={visual.image}
      alt={visual.alt}
      width={1600}
      height={1050}
      priority={priority}
      sizes="(min-width:64rem) 60vw, 100vw"
    />
  );
}
