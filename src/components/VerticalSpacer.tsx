import React, { useMemo } from 'react';
import {
  SpacerSize,
  buildSpacerClassMap,
} from './_internal/spacerSizes';

export type VerticalSpacerSize = SpacerSize;

interface VerticalSpacerProps {
  size: VerticalSpacerSize;
  isFlexChild?: boolean;
}

const spacerSizeClassMapping = buildSpacerClassMap(
  'h-system-vertical-spacers'
);

export function VerticalSpacer({ size, isFlexChild }: VerticalSpacerProps) {
  const className: string = useMemo(
    () => [spacerSizeClassMapping[size], isFlexChild ? 'flex-1' : ''].join(' '),
    [isFlexChild, size]
  );

  return <div className={className} />;
}

export default VerticalSpacer;
