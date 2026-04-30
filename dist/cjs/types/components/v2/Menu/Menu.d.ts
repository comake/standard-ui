import React, { ReactNode } from 'react';
export interface MenuOption {
    id: string;
    label: ReactNode;
    icon?: ReactNode;
    endText?: ReactNode;
    endIcon?: ReactNode;
    disabled?: boolean;
}
export type MenuItemDescriptor = MenuOption | {
    divider: true;
};
export interface MenuProps {
    options: MenuItemDescriptor[];
    label?: ReactNode;
    className?: string;
    onSelect?: (id: string, e: React.MouseEvent<HTMLButtonElement>) => void;
}
export declare function Menu({ options, label, className, onSelect }: MenuProps): React.JSX.Element;
export default Menu;
