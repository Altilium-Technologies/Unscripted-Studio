import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/siteConfig';

interface ButtonProps {
  children: ReactNode;
  to?: string;
  secondary?: boolean;
  className?: string;
}

export function Button({
  children,
  to = siteConfig.bookingPath,
  secondary = false,
  className = '',
}: ButtonProps) {
  const classes = [
    'button',
    secondary ? 'secondary' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Link className={classes} to={to}>
      {children}
    </Link>
  );
}
