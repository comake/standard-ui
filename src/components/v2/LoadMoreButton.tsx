import React, { FC, ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';
import Button from '../Button';

export interface LoadMoreButtonProps {
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  children?: ReactNode;
  className?: string;
}

const LoadMoreButton: FC<LoadMoreButtonProps> = ({
  onClick,
  disabled = false,
  loading = false,
  children,
  className = '',
}) => {
  return (
    <Button
      onClick={onClick}
      disabled={disabled || loading}
      className={twMerge(
        '!text-xs',
        className,
        loading && 'animate-pulse opacity-50 cursor-not-allowed'
      )}
    >
      {children ?? 'Load More'}
    </Button>
  );
};

export default LoadMoreButton;
