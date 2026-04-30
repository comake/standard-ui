import React, { ReactNode } from 'react';
export type TabSize = 'small' | 'large';
export type TabVariant = 'primary' | 'secondary';
export interface TabButtonProps<TValue = string> {
    label: ReactNode;
    value: TValue;
    isActive?: boolean;
    size?: TabSize;
    variant?: TabVariant;
    icon?: ReactNode;
    isPending?: boolean;
    className?: string;
    onClick?: (value: TValue) => void;
    onContextMenu?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}
export declare function TabButton<TValue = string>({ label, value, isActive, size, variant, icon, isPending, className, onClick, onContextMenu, }: TabButtonProps<TValue>): React.JSX.Element;
export default TabButton;
