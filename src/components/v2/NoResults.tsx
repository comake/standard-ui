import React, { FC } from 'react';
import Typography from '../Typography';

export interface NoResultsProps {
  className?: string;
  message?: string;
}

const NoResults: FC<NoResultsProps> = ({
  className = '',
  message = 'No results found',
}) => {
  return (
    <div className={`flex items-center justify-center px-4 py-8 ${className}`.trim()}>
      <Typography variant="caption1" className="text-gray-500 dark:text-gray-400">
        {message}
      </Typography>
    </div>
  );
};

export default NoResults;
