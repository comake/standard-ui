import { FC } from 'react';
import { CircularProgress, Typography } from 'standard-ui';
import CenteredCircularProgress from './CenteredCircularProgress';

export interface LoadingIndicatorProps {
  message?: string;
}

const LoadingIndicator: FC<LoadingIndicatorProps> = (props) => {

  return (
    <CenteredCircularProgress />
  )
}


export default LoadingIndicator;