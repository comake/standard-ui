import { FC, PropsWithChildren } from 'react';
export interface DrawerProps extends PropsWithChildren {
    open: boolean;
    title?: string;
    onClose: () => void;
    direction?: 'left' | 'right';
    width?: string;
    className?: string;
}
declare const Drawer: FC<DrawerProps>;
interface DrawerHeaderProps extends Pick<DrawerProps, 'onClose' | 'title'> {
    className?: string;
}
declare const DrawerHeader: FC<DrawerHeaderProps>;
declare const DrawerContent: FC<PropsWithChildren<{
    className?: string;
}>>;
declare const DrawerFooter: FC<PropsWithChildren<{
    className?: string;
}>>;
export { DrawerHeader, DrawerContent, DrawerFooter };
export default Drawer;
