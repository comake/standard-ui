import React, { FC } from 'react';
import { twMerge } from 'tailwind-merge';
import CircularProgress from '../CircularProgress';

export interface CenteredCircularProgressProps {
  variant?: 'primary' | 'secondary' | 'dark' | 'light';
  centered?: boolean;
}

const variantClassMap = {
  primary: 'text-brand-base-colors-primary-300',
  secondary: 'text-brand-base-colors-secondary-300',
  dark: 'text-black',
  light: 'text-white',
};

const CenteredCircularProgress: FC<CenteredCircularProgressProps> = (props) => {
  const { variant = 'primary', centered = true } = props;
  if (!centered) {
    return (
      <CircularProgress
        className={twMerge('h-5 w-5 text-gray-600 mr-0 ml-0', variantClassMap[variant])}
      />
    );
  }
  return (
    <div className="w-full flex items-center justify-center py-4">
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <CircularProgress
          className={twMerge('h-5 w-5 text-gray-600 mr-0 ml-0', variantClassMap[variant])}
        />
      </div>
    </div>
  );
};

export default CenteredCircularProgress;
