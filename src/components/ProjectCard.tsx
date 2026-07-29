import { useRef, type CSSProperties } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import LiveProjectButton from './LiveProjectButton';
import ImagePlaceholder from './ImagePlaceholder';
import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
  total: number;
}

export default function ProjectCard({ project, index, total }: ProjectCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetScale = 1 - (total - 1 - index) * 0.03;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  const stackStyle = {
    '--stack-offset': `${index * 28}px`,
  } as CSSProperties;

  const isContain = project.imagesFit === 'contain';
  const roundedBase = 'w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px]';
  const imageClass = isContain
    ? `${roundedBase} object-contain bg-white p-3 sm:p-4`
    : `${roundedBase} object-cover`;

  return (
    <div ref={containerRef} className="h-[85vh]">
      <motion.div
        className="sticky-card rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8"
        style={{ ...stackStyle, scale }}
      >
        {/* Top row */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 md:gap-8 mb-6 sm:mb-8">
          <span
            className="text-[#D7E2EA] font-black leading-none shrink-0"
            style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
          >
            {project.number}
          </span>
          <div className="flex flex-col gap-1">
            <span className="text-[#D7E2EA]/60 font-medium uppercase tracking-widest text-xs sm:text-sm">
              {project.category}
            </span>
            <span className="text-[#D7E2EA] font-medium uppercase text-xl sm:text-2xl md:text-3xl">
              {project.name}
            </span>
          </div>
          <LiveProjectButton className="ml-auto" />
        </div>

        {/* Bottom row - image grid */}
        {project.layout === 'single' ? (
          project.col2Image ? (
            <img
              src={project.col2Image}
              alt={project.name}
              loading="lazy"
              className={imageClass}
              style={{ height: 'clamp(220px, 32vw, 460px)' }}
            />
          ) : (
            <ImagePlaceholder
              className={roundedBase}
              style={{ height: 'clamp(220px, 32vw, 460px)' }}
            />
          )
        ) : (
          <div className="flex gap-3">
            <div className="flex flex-col gap-3" style={{ width: '40%' }}>
              {project.col1Image1 ? (
                <img
                  src={project.col1Image1}
                  alt={`${project.name} превью 1`}
                  loading="lazy"
                  className={imageClass}
                  style={{ height: 'clamp(130px, 16vw, 230px)' }}
                />
              ) : (
                <ImagePlaceholder
                  className={roundedBase}
                  style={{ height: 'clamp(130px, 16vw, 230px)' }}
                />
              )}
              {project.col1Image2 ? (
                <img
                  src={project.col1Image2}
                  alt={`${project.name} превью 2`}
                  loading="lazy"
                  className={imageClass}
                  style={{ height: 'clamp(160px, 22vw, 340px)' }}
                />
              ) : (
                <ImagePlaceholder
                  className={roundedBase}
                  style={{ height: 'clamp(160px, 22vw, 340px)' }}
                />
              )}
            </div>
            <div style={{ width: '60%' }}>
              {project.col2Image ? (
                <img
                  src={project.col2Image}
                  alt={`${project.name} превью 3`}
                  loading="lazy"
                  className={`${imageClass} h-full`}
                />
              ) : (
                <ImagePlaceholder className={`${roundedBase} h-full`} />
              )}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
