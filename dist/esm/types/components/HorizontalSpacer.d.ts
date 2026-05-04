import React from 'react';
import { SpacerSize } from './_internal/spacerSizes';
type HorizontalSpacerSize = SpacerSize;
interface HorizontalSpacerProps {
    size: HorizontalSpacerSize;
    isFlexChild?: boolean;
}
export declare function HorizontalSpacer({ size, isFlexChild }: HorizontalSpacerProps): React.JSX.Element;
export default HorizontalSpacer;
