import React from 'react';
interface PageColumnsProps {
    children: React.ReactNode;
    className?: string;
    ref?: React.RefObject<HTMLDivElement>;
}
declare function PageColumns({ children, className, ref }: PageColumnsProps): React.JSX.Element;
export default PageColumns;
