import type { ReactNode } from 'react';
export type NavigationBarVariant = 'primary' | 'secondary';
export type NavigationBarSpacing = 0 | 1 | 2;
export interface NavigationBarItemClasses {
    root?: string;
    textLeft?: string;
    textRight?: string;
    startIcon?: string;
    endIcon?: string;
}
export interface NavigationBarOption {
    id: string;
    label: ReactNode;
    icon?: ReactNode;
}
