import React, { useMemo } from 'react';
import {
  SpacerSize,
  buildSpacerClassMap,
} from './_internal/spacerSizes';

type HorizontalSpacerSize = SpacerSize;

interface HorizontalSpacerProps {
  size: HorizontalSpacerSize;
  isFlexChild?: boolean;
}

const spacerSizeClassMapping = buildSpacerClassMap(
  'w-system-horizontal-spacers'
);

const spacerSizeClassMappingFlex = buildSpacerClassMap(
  'min-w-system-horizontal-spacers'
);

export function HorizontalSpacer({ size, isFlexChild }: HorizontalSpacerProps) {
  const className: string = useMemo(
    () =>
      [
        spacerSizeClassMapping[size],
        isFlexChild ? `${spacerSizeClassMappingFlex[size]}` : '',
      ].join(' '),
    [isFlexChild, size]
  );

  return <div className={className} />;
}

export default HorizontalSpacer;
