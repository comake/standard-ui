import { FC, ReactNode } from 'react';
import { Button } from 'standard-ui';
import { twMerge } from 'tailwind-merge';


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
  className = '',
}) => {
  return (
    <Button onClick={onClick} disabled={disabled || loading} className={twMerge('!text-xs', className, loading && 'animate-pulse opacity-50 cursor-not-allowed')}>Load More</Button>
  );
};

export default LoadMoreButton;