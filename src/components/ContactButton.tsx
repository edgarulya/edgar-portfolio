interface ContactButtonProps {
  className?: string;
  href?: string;
  onClick?: () => void;
}

const SHARED_CLASSES =
  'rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base text-white font-medium uppercase tracking-widest transition-transform duration-200 hover:scale-[1.03] inline-block';

const SHARED_STYLE = {
  background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
  boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
  outline: '2px solid white',
  outlineOffset: '-3px',
} as const;

export default function ContactButton({ className, href, onClick }: ContactButtonProps) {
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${SHARED_CLASSES} ${className ?? ''}`}
        style={SHARED_STYLE}
      >
        Contact Me
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${SHARED_CLASSES} ${className ?? ''}`}
      style={SHARED_STYLE}
    >
      Contact Me
    </button>
  );
}
