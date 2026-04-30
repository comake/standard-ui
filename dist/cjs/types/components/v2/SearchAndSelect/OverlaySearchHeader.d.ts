import React from 'react';
import { ButtonProps } from '../../Button';
import { TextInputBaseProps } from '../../TextInput/TextInputBase';
type OverlaySearchHeaderVariants = 'largeNavigation' | 'large' | 'small';
export interface OverlaySearchHeaderProps {
    header: string | React.ReactNode;
    onClose?: () => void;
    variant?: OverlaySearchHeaderVariants;
    leftButtonsConfig?: ButtonProps[];
    rightButtonsConfig?: ButtonProps[];
    onSearchValueChange: (newValue: string) => void;
    searchValue?: string;
    inputProps?: TextInputBaseProps['inputProps'];
}
declare function OverlaySearchHeader({ header, onClose, leftButtonsConfig, rightButtonsConfig, variant, onSearchValueChange, searchValue, inputProps, }: OverlaySearchHeaderProps): React.JSX.Element;
export default OverlaySearchHeader;
