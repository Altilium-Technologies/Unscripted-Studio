import type { ReactNode } from 'react';

interface SectionHeadingProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

export function SectionHeading({
  title,
  description,
  children,
}: SectionHeadingProps) {
  return (
    <div className="section-title">
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {children}
    </div>
  );
}
