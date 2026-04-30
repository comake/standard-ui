import React from 'react';
export interface SectionHeaderProps {
    label?: string;
    type?: 'title-with-actions' | 'header';
    leftAlignedChildren?: React.ReactNode;
    rightAlignedChildren?: React.ReactNode;
    className?: string;
    shouldAddVerticalSpacers?: boolean;
}
export declare function SectionHeader({ label, type, leftAlignedChildren, rightAlignedChildren, className, shouldAddVerticalSpacers, }: SectionHeaderProps): React.JSX.Element;
export default SectionHeader;
