import React from 'react';
import CircularProgress from '@/features/atomicComponents/CircularProgress';
import { Typography } from 'standard-ui';
import CenteredCircularProgress from './CenteredCircularProgress';

interface Props {
  message?: string;
}
function FullScreenOverlayLoader(props: Props) {
  return (
    <div className="fixed inset-0 z-20 bg-[#00000047] flex items-center justify-center">
      <div className="flex flex-col items-center justify-center gap-4">
        <Typography className="!text-white font-bold !text-2xl">
          {props.message}
        </Typography>
        <CenteredCircularProgress variant='light' />
      </div>
    </div>
  );
}

export default FullScreenOverlayLoader;
