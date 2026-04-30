import React from 'react';
import { Typography } from 'standard-ui';

export const FOOTER_HEIGHT = 400;

function Footer() {
  const heightClass = 'min-h-[400px] h-[400px]';

  return (
    <div className={`${heightClass} flex flex-col justify-center mt-auto mb-0`}>
      <Typography variant="h5" className="!font-bold text-center text-text-base-base-500">
        Standard Knowledge Platform
      </Typography>
      <Typography variant="h5" className="!font-bold text-center text-text-base-base-500">
        by Comake
      </Typography>
    </div>
  );
}

export default Footer;
