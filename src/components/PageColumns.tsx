import React from 'react';
import { twJoin } from 'tailwind-merge';

interface PageColumnsProps {
  children: React.ReactNode;
  className?: string;
  ref?: React.RefObject<HTMLDivElement>;
}

function PageColumns({ children, className, ref }: PageColumnsProps) {
  return (
    <div className={twJoin('grid grid-cols-page', className)} ref={ref}>
      {children}
    </div>
  );
}

export default PageColumns;