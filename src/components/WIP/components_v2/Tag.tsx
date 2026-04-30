import { renderIcon } from '@/lib/adhoc-utils/icon-renderer';
import React from 'react';
import { twJoin } from 'tailwind-merge';

interface TagProps {
  variant: string;
  label: string;
  icon?: string;
}

const COLORS = [
  'bg-blue-100 text-blue-800',
  'bg-green-100 text-green-800',
  'bg-yellow-100 text-yellow-800',
  'bg-red-100 text-red-800',
  'bg-purple-100 text-purple-800',
  'bg-indigo-100 text-indigo-800',
  'bg-pink-100 text-pink-800',
  'bg-gray-100 text-gray-800',
];

function Tag({ label, variant, icon }: TagProps) {
  const getRandomColorBasedOnLength = (length: number) => {
    return COLORS[length % COLORS.length];
  };
  return (
    <div
      className={twJoin(
        'flex items-center font-bold justify-center tags text-xs w-fit px-2 py-1 rounded-core-border-radius-pill',
        variant,
        getRandomColorBasedOnLength(label.length)
      )}
    >
      {!!icon && renderIcon(icon)}
      {label}
    </div>
  );
}

export default Tag;
