import React from 'react';
export interface PageContentSectionProps {
    children: React.ReactNode;
    className?: string;
    type?: 'spaced-out' | 'compact' | 'extra-compact';
    containerClassName?: string;
}
export declare const PageContentSection: React.ForwardRefExoticComponent<PageContentSectionProps & React.RefAttributes<HTMLDivElement>>;
export default PageContentSection;
