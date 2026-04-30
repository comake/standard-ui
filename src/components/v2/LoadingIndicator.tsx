import React, { FC } from 'react';
import Typography from '../Typography';
import CenteredCircularProgress from './CenteredCircularProgress';

export interface LoadingIndicatorProps {
  message?: string;
}

const LoadingIndicator: FC<LoadingIndicatorProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <CenteredCircularProgress />
      {message && (
        <Typography variant="caption1" className="text-gray-600">
          {message}
        </Typography>
      )}
    </div>
  );
};

export default LoadingIndicator;
