import { ArrowUpRight } from 'lucide-react';

interface LiveProjectButtonProps {
  className?: string;
  href?: string;
  label?: string;
}

export default function LiveProjectButton({ className, href, label = 'Подробнее' }: LiveProjectButtonProps) {
  return (
    <a
      href={href ?? '#'}
      className={`inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base text-[#D7E2EA] font-medium uppercase tracking-widest transition-colors duration-200 hover:bg-[#D7E2EA]/10 ${className ?? ''}`}
    >
      {label}
      <ArrowUpRight size={18} strokeWidth={2} />
    </a>
  );
}
