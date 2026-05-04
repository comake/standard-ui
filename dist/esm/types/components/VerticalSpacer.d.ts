import React from 'react';
import { SpacerSize } from './_internal/spacerSizes';
export type VerticalSpacerSize = SpacerSize;
interface VerticalSpacerProps {
    size: VerticalSpacerSize;
    isFlexChild?: boolean;
}
export declare function VerticalSpacer({ size, isFlexChild }: VerticalSpacerProps): React.JSX.Element;
export default VerticalSpacer;
