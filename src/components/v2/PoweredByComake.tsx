import React from 'react';
import { twMerge } from 'tailwind-merge';
import Typography from '../Typography';

export interface PoweredByComakeProps {
  className?: string;
}

function PoweredByComake(props: PoweredByComakeProps) {
  return (
    <Typography className={twMerge('!text-white !text-[10px]', props.className)}>
      Powered by&nbsp;
      <strong>
        <a className="hover:underline" href="https://skl.ai" target="_blank" rel="noreferrer">
          SKL
        </a>
      </strong>
    </Typography>
  );
}

export default PoweredByComake;
