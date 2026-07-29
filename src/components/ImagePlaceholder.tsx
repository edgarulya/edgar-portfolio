import type { CSSProperties } from 'react';
import { ImageIcon } from 'lucide-react';

interface ImagePlaceholderProps {
  label?: string;
  className?: string;
  style?: CSSProperties;
}

export default function ImagePlaceholder({
  label = 'Добавь изображение',
  className,
  style,
}: ImagePlaceholderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 border-2 border-dashed border-[#D7E2EA]/30 text-[#D7E2EA]/40 ${className ?? ''}`}
      style={style}
    >
      <ImageIcon size={28} strokeWidth={1.5} />
      <span className="text-[10px] sm:text-xs uppercase tracking-wider text-center px-2">
        {label}
      </span>
    </div>
  );
}
