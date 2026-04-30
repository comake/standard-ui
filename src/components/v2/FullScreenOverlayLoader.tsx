import React from 'react';
import Typography from '../Typography';
import CenteredCircularProgress from './CenteredCircularProgress';

export interface FullScreenOverlayLoaderProps {
  message?: string;
}

function FullScreenOverlayLoader(props: FullScreenOverlayLoaderProps) {
  return (
    <div className="fixed inset-0 z-20 bg-[#00000047] flex items-center justify-center">
      <div className="flex flex-col items-center justify-center gap-4">
        {props.message && (
          <Typography className="!text-white font-bold !text-2xl">
            {props.message}
          </Typography>
        )}
        <CenteredCircularProgress variant="light" />
      </div>
    </div>
  );
}

export default FullScreenOverlayLoader;
