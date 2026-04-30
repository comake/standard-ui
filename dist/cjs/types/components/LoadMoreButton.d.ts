import { FC, ReactNode } from 'react';
export interface LoadMoreButtonProps {
    onClick?: () => void;
    disabled?: boolean;
    loading?: boolean;
    children?: ReactNode;
    className?: string;
}
declare const LoadMoreButton: FC<LoadMoreButtonProps>;
export default LoadMoreButton;
