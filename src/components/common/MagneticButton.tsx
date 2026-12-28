import { useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { isDesktopPointer, prefersReducedMotion } from '../../animations/gsapConfig';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  to?: string;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  ariaLabel?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  to,
  href,
  type = 'button',
  disabled = false,
  ariaLabel,
  strength = 0.22,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current || !isDesktopPointer() || prefersReducedMotion()) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate3d(0, 0, 0)';
  };

  const sharedClasses = `inline-flex min-h-[44px] items-center justify-center gap-2 transition-transform duration-300 ease-editorial active:scale-[0.98] ${className}`;

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="inline-flex will-change-transform transition-transform duration-300 ease-editorial"
    >
      {to ? (
        <Link to={to} onClick={onClick} aria-label={ariaLabel} className={sharedClasses}>
          {children}
        </Link>
      ) : href ? (
        <a
          href={href}
          onClick={onClick}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {children}
        </button>
      )}
    </div>
  );
}
