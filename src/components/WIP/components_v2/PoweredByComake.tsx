import Link from 'next/link';
import React from 'react';
import { Typography } from 'standard-ui';
import { twMerge } from 'tailwind-merge';

interface PoweredByComakeProps {
  className?: string;
}
function PoweredByComake(props: PoweredByComakeProps) {
  return (
    <Typography className={twMerge('!text-white !text-[10px]', props.className)}>
      Powered by&nbsp;
      <strong><Link className='hover:underline' href="https://skl.ai" target="_blank">SKL</Link></strong>
    </Typography>
  );
}

export default PoweredByComake;
