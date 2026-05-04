import React, { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

export interface NavigationBarProps {
  header?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Render as <ul> by default; set to false to render as a <div> for non-list contexts. */
  asList?: boolean;
}

export function NavigationBar({
  header,
  footer,
  children,
  className,
  asList = true,
}: NavigationBarProps) {
  const Container = asList ? 'ul' : 'div';
  return (
    <nav className={twMerge('navigation-bar flex flex-col', className)}>
      {header}
      <Container className="navigation-bar-list flex flex-col">{children}</Container>
      {footer}
    </nav>
  );
}

export default NavigationBar;
