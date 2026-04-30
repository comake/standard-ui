import React$1, { PropsWithChildren, FC, ComponentType, HTMLProps, MutableRefObject, ReactNode, RefObject, ElementType, ReactElement, Dispatch, SetStateAction } from 'react';
import * as RxDialog from '@radix-ui/react-dialog';
import * as RxPopover from '@radix-ui/react-popover';
import * as RxToast from '@radix-ui/react-toast';

type AlertVariants = "info" | "success" | "warning" | "error";
interface AlertProps extends PropsWithChildren {
    variant?: AlertVariants;
    className?: string;
    role?: "alert" | "status";
}
declare function Alert({ variant, className, role, children, }: AlertProps): React$1.JSX.Element;

interface CircularProgressProps {
    className?: string;
}
declare const CircularProgress: FC<CircularProgressProps>;

declare function ArrowDownSolid(props: IconProps): React$1.JSX.Element;

declare function ArrowTopRight({ className }: IconProps): React$1.JSX.Element;

declare function Overlay({ className }: IconProps): React$1.JSX.Element;

declare function Plus(props: IconProps): React$1.JSX.Element;

declare function Commit(props: IconProps): React$1.JSX.Element;

type TableProps = IconProps;
declare function Table({ className }: TableProps): React$1.JSX.Element;

declare function Graph(props: IconProps): React$1.JSX.Element;

declare function Fork(props: IconProps): React$1.JSX.Element;

type ArrowRightSolidProps = IconProps;
declare function ArrowRightSolid({ className }: ArrowRightSolidProps): React$1.JSX.Element;

declare function PlusSolid(props: IconProps): React$1.JSX.Element;

declare function Empty(props: IconProps): React$1.JSX.Element;

type MenuProps$1 = IconProps;
declare function Menu$1({ className }: MenuProps$1): React$1.JSX.Element;

declare function IssueOpen(props: IconProps): React$1.JSX.Element;

interface SvgSupportedIconProps extends IconProps {
    icon: keyof typeof IconMap;
}
interface SvgExternalIconProps extends IconProps {
    ExternalIcon: ComponentType;
}
interface IconProps {
    className?: string;
    title?: string;
}
declare const IconMap: {
    readonly progress: React$1.FC<CircularProgressProps>;
    readonly table: typeof Table;
    readonly search: React$1.FC<IconProps>;
    readonly moreHorizontal: React$1.FC<IconProps>;
    readonly arrowDownSolid: typeof ArrowDownSolid;
    readonly arrowRightSolid: typeof ArrowRightSolid;
    readonly trash: React$1.FC<IconProps>;
    readonly eyeOpen: React$1.FC<IconProps>;
    readonly eyeClose: React$1.FC<IconProps>;
    readonly help: React$1.FC<IconProps>;
    readonly filter: React$1.FC<IconProps>;
    readonly pencil: React$1.FC<IconProps>;
    readonly group: React$1.FC<IconProps>;
    readonly rightArrow: React$1.FC<IconProps>;
    readonly leftArrow: React$1.FC<IconProps>;
    readonly lock: React$1.FC<IconProps>;
    readonly link: React$1.FC<IconProps>;
    readonly plus: typeof Plus;
    readonly upArrow: React$1.FC<IconProps>;
    readonly downArrow: React$1.FC<IconProps>;
    readonly chevronDown: React$1.FC<IconProps>;
    readonly chevronUp: React$1.FC<IconProps>;
    readonly chevronRight: React$1.FC<IconProps>;
    readonly chevronLeft: React$1.FC<IconProps>;
    readonly checkSquare: React$1.FC<IconProps>;
    readonly external: React$1.FC<IconProps>;
    readonly sort: React$1.FC<IconProps>;
    readonly sortCountAscending: React$1.FC<IconProps>;
    readonly sortCountDescending: React$1.FC<IconProps>;
    readonly comment: React$1.FC<IconProps>;
    readonly check: React$1.FC<IconProps>;
    readonly ellipsis: React$1.FC<IconProps>;
    readonly close: React$1.FC<IconProps>;
    readonly home: React$1.FC<IconProps>;
    readonly questionCircle: React$1.FC<IconProps>;
    readonly successCheck: React$1.FC<IconProps>;
    readonly error: React$1.FC<IconProps>;
    readonly info: React$1.FC<IconProps>;
    readonly expand: React$1.FC<IconProps>;
    readonly lightning: React$1.FC<IconProps>;
    readonly list: React$1.FC<IconProps>;
    readonly layout: React$1.FC<IconProps>;
    readonly code: React$1.FC<IconProps>;
    readonly copy: React$1.FC<IconProps>;
    readonly download: React$1.FC<IconProps>;
    readonly dragHandle: React$1.FC<IconProps>;
    readonly arrowTopRight: typeof ArrowTopRight;
    readonly overlay: typeof Overlay;
    readonly transform: React$1.FC<IconProps>;
    readonly play: React$1.FC<IconProps>;
    readonly plug: React$1.FC<IconProps>;
    readonly commit: typeof Commit;
    readonly graph: typeof Graph;
    readonly fork: typeof Fork;
    readonly plusSolid: typeof PlusSolid;
    readonly empty: typeof Empty;
    readonly menu: typeof Menu$1;
    readonly issueOpen: typeof IssueOpen;
};
type SvgIconProps = SvgSupportedIconProps | SvgExternalIconProps;
declare const SvgIcon: FC<SvgIconProps>;

interface AlertIconProps {
    icon?: SvgSupportedIconProps["icon"] | SvgExternalIconProps["ExternalIcon"];
    variant?: AlertVariants;
    className?: string;
}
declare function AlertIcon({ icon, variant, className }: AlertIconProps): React$1.JSX.Element;

type TypographyElements = HTMLHeadingElement | HTMLSpanElement | HTMLParagraphElement;
type TypographyVariants = 'display-large' | 'display-medium' | 'display-small' | 'display-x-small' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'b1' | 'b2' | 'caption1' | 'caption2';
interface TypographyProps extends PropsWithChildren, Pick<HTMLProps<HTMLParagraphElement>, 'tabIndex' | 'onClick'> {
    variant?: TypographyVariants;
    className?: string;
    dangerouslySetInnerHTML?: string;
    id?: string;
    componentRef?: MutableRefObject<HTMLHeadingElement | null> | MutableRefObject<HTMLSpanElement | null> | MutableRefObject<HTMLParagraphElement | null>;
}
declare function Typography({ variant, className: cn, children, dangerouslySetInnerHTML, id, componentRef, ...nativeProps }: TypographyProps): React$1.JSX.Element;

interface AlertTitleProps extends PropsWithChildren {
    className?: string;
    typographyVariant?: TypographyVariants;
}
declare function AlertTitle({ className, typographyVariant, children, }: AlertTitleProps): React$1.JSX.Element;

interface AlertDescriptionProps extends PropsWithChildren {
    className?: string;
    typographyVariant?: TypographyVariants;
}
declare function AlertDescription({ className, typographyVariant, children, }: AlertDescriptionProps): React$1.JSX.Element;

interface AlertActionsProps extends PropsWithChildren {
    className?: string;
}
declare function AlertActions({ className, children }: AlertActionsProps): React$1.JSX.Element;

interface AlertCloseProps extends PropsWithChildren {
    onClick?: (e: React$1.MouseEvent<HTMLButtonElement>) => void;
    className?: string;
    icon?: SvgSupportedIconProps["icon"];
    iconClassName?: string;
    ariaLabel?: string;
}
declare function AlertClose({ onClick, className, icon, iconClassName, ariaLabel, children, }: AlertCloseProps): React$1.JSX.Element;

type AvatarSizeVariant = "s";
interface AvatarProps {
    url: string;
    size?: AvatarSizeVariant;
}
declare function Avatar({ url, size }: AvatarProps): React$1.JSX.Element;

interface AvatarListProps {
    imageList: string[];
    additionalCount?: number;
    label?: string;
}
declare function AvatarList({ imageList, additionalCount, label }: AvatarListProps): React$1.JSX.Element;

type TooltipVariants = "primary" | "secondary";
interface TooltipProps extends PropsWithChildren {
    content: string | ReactNode;
    variant?: TooltipVariants;
}
declare function Tooltip({ content, children, variant, }: TooltipProps): React$1.JSX.Element;

type ButtonVariants = "primary" | "secondary" | "link";
type ButtonClickHandler = (e: React$1.MouseEvent<HTMLButtonElement>) => void;
type AnchorClickHandler = (e: React$1.MouseEvent<HTMLAnchorElement>) => void;
interface ButtonProps extends PropsWithChildren<Pick<HTMLProps<HTMLButtonElement>, "className" | "disabled" | "title" | "id">> {
    tooltipProps?: TooltipProps;
    type?: "submit";
    onClick?: ButtonClickHandler | AnchorClickHandler;
    colorVariant?: "red" | "green";
    variant?: ButtonVariants;
    startIcon?: SvgSupportedIconProps["icon"] | SvgExternalIconProps["ExternalIcon"];
    startIconClass?: string;
    endIcon?: SvgSupportedIconProps["icon"] | SvgExternalIconProps["ExternalIcon"];
    endIconClass?: string;
    isIconButton?: boolean;
    link?: string;
    isExternal?: boolean;
    badge?: string;
    LinkComponent?: React$1.ElementType;
}
declare const Button: React$1.ForwardRefExoticComponent<ButtonProps & React$1.RefAttributes<HTMLButtonElement | HTMLAnchorElement>>;

interface ButtonsSetProps {
    buttons: ButtonProps[];
    className?: string;
}
declare const ButtonsSet: FC<ButtonsSetProps>;

type CardContentVariants = 'icon' | 'large-title-right-align' | 'large-title-left-align' | 'simple-long-description' | 'with-additional-content';
interface CardContentProps {
    title?: ReactNode;
    subtitle?: ReactNode;
    description?: ReactNode;
    icon?: SvgSupportedIconProps['icon'];
    variant: CardContentVariants;
    isLoading?: boolean;
    additionalContent?: ReactNode;
    className?: string;
    classes?: {
        topSectionClassName?: string;
        titleClassName?: string;
        subtitleClassName?: string;
        descriptionClassName?: string;
    };
}
declare function CardContent({ title, subtitle, variant: v, description, icon, isLoading, additionalContent, classes, className: rootClassName, }: CardContentProps): React$1.JSX.Element;

interface CheckboxProps {
    label: string;
    name: string;
    onChange: React$1.ChangeEventHandler<HTMLInputElement>;
    isChecked?: boolean;
    isDisabled?: boolean;
    className?: string;
    labelClassName?: string;
    inputClassName?: string;
}
declare function Checkbox({ label, name, isDisabled, onChange, isChecked, className, labelClassName, inputClassName, }: CheckboxProps): React$1.JSX.Element;

interface ClickAwayListenerProps extends HTMLProps<HTMLDivElement> {
    onClickAway: () => void;
    className?: string;
}
declare const ClickAwayListener: React$1.ForwardRefExoticComponent<Omit<React$1.PropsWithChildren<ClickAwayListenerProps>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

interface DialogProps extends PropsWithChildren {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    modal?: boolean;
}
declare function Dialog({ open, defaultOpen, onOpenChange, modal, children, }: DialogProps): React$1.JSX.Element;

interface DialogTriggerProps extends PropsWithChildren {
    asChild?: boolean;
    className?: string;
}
declare function DialogTrigger({ asChild, className, children, }: DialogTriggerProps): React$1.JSX.Element;

type DialogVariants = "primary" | "secondary";
type DialogSize = "s" | "m" | "l" | "xl";
interface DialogContentProps extends PropsWithChildren {
    variant?: DialogVariants;
    size?: DialogSize;
    className?: string;
    overlayClassName?: string;
    hideOverlay?: boolean;
    onEscapeKeyDown?: (e: KeyboardEvent) => void;
    onPointerDownOutside?: RxDialog.DialogContentProps["onPointerDownOutside"];
    onInteractOutside?: RxDialog.DialogContentProps["onInteractOutside"];
    ariaLabel?: string;
    ariaDescribedBy?: string;
}
declare function DialogContent({ variant, size, className, overlayClassName, hideOverlay, onEscapeKeyDown, onPointerDownOutside, onInteractOutside, ariaLabel, ariaDescribedBy, children, }: DialogContentProps): React$1.JSX.Element;

interface DialogHeaderProps extends PropsWithChildren {
    className?: string;
}
declare function DialogHeader({ className, children }: DialogHeaderProps): React$1.JSX.Element;

interface DialogTitleProps extends PropsWithChildren {
    className?: string;
    typographyVariant?: TypographyVariants;
}
declare function DialogTitle({ className, typographyVariant, children, }: DialogTitleProps): React$1.JSX.Element;

interface DialogDescriptionProps extends PropsWithChildren {
    className?: string;
    typographyVariant?: TypographyVariants;
}
declare function DialogDescription({ className, typographyVariant, children, }: DialogDescriptionProps): React$1.JSX.Element;

interface DialogBodyProps extends PropsWithChildren {
    className?: string;
}
declare function DialogBody({ className, children }: DialogBodyProps): React$1.JSX.Element;

type DialogFooterAlignment = "start" | "center" | "end" | "between";
interface DialogFooterProps extends PropsWithChildren {
    className?: string;
    align?: DialogFooterAlignment;
}
declare function DialogFooter({ className, align, children, }: DialogFooterProps): React$1.JSX.Element;

interface DialogActionsProps extends PropsWithChildren {
    className?: string;
}
declare function DialogActions({ className, children }: DialogActionsProps): React$1.JSX.Element;

interface DialogCloseProps extends PropsWithChildren {
    asChild?: boolean;
    className?: string;
    icon?: SvgSupportedIconProps["icon"];
    iconClassName?: string;
    ariaLabel?: string;
}
declare function DialogClose({ asChild, className, icon, iconClassName, ariaLabel, children, }: DialogCloseProps): React$1.JSX.Element;

interface DrawerProps$1 extends PropsWithChildren {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    modal?: boolean;
}
declare function Drawer$1({ open, defaultOpen, onOpenChange, modal, children, }: DrawerProps$1): React$1.JSX.Element;

interface DrawerTriggerProps extends PropsWithChildren {
    asChild?: boolean;
    className?: string;
}
declare function DrawerTrigger({ asChild, className, children, }: DrawerTriggerProps): React$1.JSX.Element;

type DrawerVariants = "primary" | "secondary";
type DrawerSide = "left" | "right" | "top" | "bottom";
type DrawerSize = "s" | "m" | "l" | "xl";
interface DrawerContentProps extends PropsWithChildren {
    variant?: DrawerVariants;
    side?: DrawerSide;
    size?: DrawerSize;
    className?: string;
    overlayClassName?: string;
    hideOverlay?: boolean;
    onEscapeKeyDown?: (e: KeyboardEvent) => void;
    onPointerDownOutside?: RxDialog.DialogContentProps["onPointerDownOutside"];
    onInteractOutside?: RxDialog.DialogContentProps["onInteractOutside"];
    ariaLabel?: string;
    ariaDescribedBy?: string;
}
declare function DrawerContent({ variant, side, size, className, overlayClassName, hideOverlay, onEscapeKeyDown, onPointerDownOutside, onInteractOutside, ariaLabel, ariaDescribedBy, children, }: DrawerContentProps): React$1.JSX.Element;

interface DrawerHeaderProps extends PropsWithChildren {
    className?: string;
}
declare function DrawerHeader({ className, children }: DrawerHeaderProps): React$1.JSX.Element;

interface DrawerTitleProps extends PropsWithChildren {
    className?: string;
    typographyVariant?: TypographyVariants;
}
declare function DrawerTitle({ className, typographyVariant, children, }: DrawerTitleProps): React$1.JSX.Element;

interface DrawerDescriptionProps extends PropsWithChildren {
    className?: string;
    typographyVariant?: TypographyVariants;
}
declare function DrawerDescription({ className, typographyVariant, children, }: DrawerDescriptionProps): React$1.JSX.Element;

interface DrawerBodyProps extends PropsWithChildren {
    className?: string;
}
declare function DrawerBody({ className, children }: DrawerBodyProps): React$1.JSX.Element;

type DrawerFooterAlignment = "start" | "center" | "end" | "between";
interface DrawerFooterProps extends PropsWithChildren {
    className?: string;
    align?: DrawerFooterAlignment;
}
declare function DrawerFooter({ className, align, children, }: DrawerFooterProps): React$1.JSX.Element;

interface DrawerCloseProps extends PropsWithChildren {
    asChild?: boolean;
    className?: string;
    icon?: SvgSupportedIconProps["icon"];
    iconClassName?: string;
    ariaLabel?: string;
}
declare function DrawerClose({ asChild, className, icon, iconClassName, ariaLabel, children, }: DrawerCloseProps): React$1.JSX.Element;

interface DropdownMenuProps extends PropsWithChildren {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    modal?: boolean;
}
declare function DropdownMenu({ open, defaultOpen, onOpenChange, modal, children, }: DropdownMenuProps): React$1.JSX.Element;

interface DropdownMenuTriggerProps extends PropsWithChildren {
    asChild?: boolean;
    className?: string;
    disabled?: boolean;
}
declare function DropdownMenuTrigger({ asChild, className, disabled, children, }: DropdownMenuTriggerProps): React$1.JSX.Element;

type DropdownMenuVariants = "primary" | "secondary";
type DropdownMenuSide = "top" | "right" | "bottom" | "left";
type DropdownMenuAlign = "start" | "center" | "end";
interface DropdownMenuContentProps extends PropsWithChildren {
    variant?: DropdownMenuVariants;
    side?: DropdownMenuSide;
    align?: DropdownMenuAlign;
    sideOffset?: number;
    alignOffset?: number;
    className?: string;
    loop?: boolean;
    ariaLabel?: string;
}
declare function DropdownMenuContent({ variant, side, align, sideOffset, alignOffset, className, loop, ariaLabel, children, }: DropdownMenuContentProps): React$1.JSX.Element;

type DropdownMenuItemColorVariant = "default" | "red" | "green";
interface DropdownMenuItemProps extends PropsWithChildren {
    onSelect?: (e: Event) => void;
    disabled?: boolean;
    startIcon?: SvgSupportedIconProps["icon"] | SvgExternalIconProps["ExternalIcon"];
    startIconClass?: string;
    endIcon?: SvgSupportedIconProps["icon"] | SvgExternalIconProps["ExternalIcon"];
    endIconClass?: string;
    colorVariant?: DropdownMenuItemColorVariant;
    className?: string;
    textValue?: string;
}
declare function DropdownMenuItem({ onSelect, disabled, startIcon, startIconClass, endIcon, endIconClass, colorVariant, className, textValue, children, }: DropdownMenuItemProps): React$1.JSX.Element;

interface DropdownMenuLabelProps extends PropsWithChildren {
    className?: string;
}
declare function DropdownMenuLabel({ className, children, }: DropdownMenuLabelProps): React$1.JSX.Element;

interface DropdownMenuSeparatorProps {
    className?: string;
}
declare function DropdownMenuSeparator({ className, }: DropdownMenuSeparatorProps): React$1.JSX.Element;

interface DropdownMenuGroupProps extends PropsWithChildren {
    className?: string;
}
declare function DropdownMenuGroup({ className, children, }: DropdownMenuGroupProps): React$1.JSX.Element;

type HorizontalSpacerSize = 'xxxxs' | 'xxxs' | 'xxs' | 'xs' | 's' | 'm' | 'l' | 'xl' | 'xxl' | 'xxxl' | 'xxxxl';
interface HorizontalSpacerProps {
    size: HorizontalSpacerSize;
    isFlexChild?: boolean;
}
declare function HorizontalSpacer({ size, isFlexChild }: HorizontalSpacerProps): React$1.JSX.Element;

interface AppShellClasses {
    root?: string;
    body?: string;
    sidebar?: string;
}
interface AppShellProps {
    header: ReactNode;
    sidebar: ReactNode;
    mobileDrawer?: ReactNode;
    isSidebarCollapsed?: boolean;
    isMobile?: boolean;
    classes?: AppShellClasses;
}
declare function AppShell(props: PropsWithChildren<AppShellProps>): React$1.JSX.Element;

interface CollapsibleSidebarClasses {
    root?: string;
    sidebar?: string;
    sidebarDetached?: string;
    sidebarAttached?: string;
    content?: string;
    trigger?: string;
}
interface CollapsibleSidebarLayoutProps {
    sidebar: ReactNode;
    header?: ReactNode;
    isVisible: boolean;
    isDetached: boolean;
    onPin: () => void;
    onUnpin: () => void;
    onSidebarMouseEnter: () => void;
    onSidebarMouseLeave: () => void;
    pinIcon: ReactNode;
    unpinIcon: ReactNode;
    expandIcon: ReactNode;
    classes?: CollapsibleSidebarClasses;
}
declare function CollapsibleSidebarLayout(props: PropsWithChildren<CollapsibleSidebarLayoutProps>): React$1.JSX.Element;

interface FixedSidebarClasses {
    root?: string;
    sidebar?: string;
    content?: string;
    contentInner?: string;
    topRight?: string;
}
interface FixedSidebarLayoutProps {
    sidebar: ReactNode;
    topRightSlot?: ReactNode;
    classes?: FixedSidebarClasses;
}
declare function FixedSidebarLayout(props: PropsWithChildren<FixedSidebarLayoutProps>): React$1.JSX.Element;

interface MobileDrawerShellClasses {
    root?: string;
    header?: string;
    headerInner?: string;
}
interface MobileDrawerShellProps {
    drawer: ReactNode;
    drawerOpen: boolean;
    hideHeader?: boolean;
    showBackButton?: boolean;
    onBack?: () => void;
    backButtonId?: string;
    headerSlotRef: RefObject<HTMLDivElement>;
    classes?: MobileDrawerShellClasses;
}
declare const MobileDrawerShell: FC<PropsWithChildren<MobileDrawerShellProps>>;

type NavigationBarVariants$1 = 'primary' | 'secondary';
type SpacingVariants$1 = 0 | 1 | 2;
interface NavigationBarHeaderProps$1 {
    contentLeft: string | ReactNode;
    contentRight?: string | ReactNode;
    variant?: NavigationBarVariants$1;
    leftIcon?: SvgSupportedIconProps['icon'];
    rightIcon?: SvgSupportedIconProps['icon'];
    className?: string;
    spacing?: SpacingVariants$1;
    onClick?: () => void;
}
declare function NavigationBarHeader$1({ contentLeft, contentRight, leftIcon, rightIcon, variant, className: cn, spacing, onClick, }: NavigationBarHeaderProps$1): React$1.JSX.Element;

type SpacingVariants = 0 | 1 | 2;
type NavigationBarVariants = 'primary' | 'secondary';
interface NavigationBarItemClasses$1 {
    root?: string;
    startIcon?: string;
    endIcon?: string;
}
/**
 * NavigationBarItem component for creating navigation items with icons, text, and interactive states.
 * Can render as either a list item or a link element.
 */
interface NavigationBarItemProps$1 {
    /** Icon displayed at the end of the navigation item */
    endIcon?: SvgSupportedIconProps['icon'] | SvgExternalIconProps['ExternalIcon'];
    /** Primary text content displayed on the left side. Required but can be hidden if isIconButton is true */
    textLeft: ReactNode;
    /** Optional text displayed on the right side */
    textRight?: ReactNode;
    /** Icon displayed at the start of the navigation item */
    startIcon?: SvgSupportedIconProps['icon'] | SvgExternalIconProps['ExternalIcon'];
    /** Optional label for the start icon when used without text (for accessibility) */
    startIconLabel?: string;
    /** Custom class names for specific parts of the component */
    classes?: NavigationBarItemClasses$1;
    /** Click handler for the start icon button. If provided, icon becomes independently clickable */
    handleIconClick?: React$1.MouseEventHandler<HTMLButtonElement>;
    /** Click handler for the main navigation item */
    onClick?: React$1.MouseEventHandler<HTMLLIElement | HTMLAnchorElement>;
    /** If true, disables all interactions */
    disabled?: boolean;
    /** If true, applies active/selected styles */
    isActive?: boolean;
    /** Spacing level variant (0-2) for different indentation levels */
    spacing?: SpacingVariants;
    /** Visual variant of the navigation item */
    variant?: NavigationBarVariants;
    /** Additional left padding in pixels */
    leftIndent?: number;
    /** If true, hides the text and only shows icons */
    isIconButton?: boolean;
    /** Additional class names for the root element */
    className?: string;
    /** If provided, renders as a link with this href */
    link?: string;
    /** Tooltip configuration. Auto-generated for overflowing text if not provided */
    tooltipProps?: TooltipProps;
    /** Custom link component (e.g., Next.js Link, React Router Link) */
    LinkComponent?: React$1.ElementType;
    /** Context menu handler */
    onContextMenu?: (e: React$1.MouseEvent<HTMLAnchorElement | HTMLLIElement>) => void;
}
declare const NavigationBarItem$1: React$1.ForwardRefExoticComponent<NavigationBarItemProps$1 & React$1.RefAttributes<HTMLAnchorElement | HTMLLIElement>>;

interface NavigationBarItemWithDropDownProps extends NavigationBarItemProps$1 {
    additionalOptions: OptionItem[][];
}
declare function NavigationBarItemWithDropdown({ additionalOptions, ...navBarItemProps }: NavigationBarItemWithDropDownProps): React$1.JSX.Element;

interface OptionItem {
    label: string;
    icon: SvgSupportedIconProps['icon'];
    action?: (e: React$1.MouseEvent<HTMLLIElement>) => void;
    className?: string;
    OverlayContent?: () => JSX.Element;
}

interface PopoverProps extends PropsWithChildren {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    modal?: boolean;
}
declare function Popover({ open, defaultOpen, onOpenChange, modal, children, }: PopoverProps): React$1.JSX.Element;

interface PopoverTriggerProps extends PropsWithChildren {
    asChild?: boolean;
    className?: string;
}
declare function PopoverTrigger({ asChild, className, children, }: PopoverTriggerProps): React$1.JSX.Element;

type PopoverVariants = "primary" | "secondary";
type PopoverSide = "top" | "right" | "bottom" | "left";
type PopoverAlign = "start" | "center" | "end";
interface PopoverContentProps extends PropsWithChildren {
    variant?: PopoverVariants;
    side?: PopoverSide;
    align?: PopoverAlign;
    sideOffset?: number;
    alignOffset?: number;
    className?: string;
    avoidCollisions?: boolean;
    onEscapeKeyDown?: (e: KeyboardEvent) => void;
    onPointerDownOutside?: RxPopover.PopoverContentProps["onPointerDownOutside"];
    onInteractOutside?: RxPopover.PopoverContentProps["onInteractOutside"];
    ariaLabel?: string;
}
declare function PopoverContent({ variant, side, align, sideOffset, alignOffset, className, avoidCollisions, onEscapeKeyDown, onPointerDownOutside, onInteractOutside, ariaLabel, children, }: PopoverContentProps): React$1.JSX.Element;

interface PopoverArrowProps {
    className?: string;
    width?: number;
    height?: number;
}
declare function PopoverArrow({ className, width, height, }: PopoverArrowProps): React$1.JSX.Element;

interface PopoverCloseProps extends PropsWithChildren {
    asChild?: boolean;
    className?: string;
    icon?: SvgSupportedIconProps["icon"];
    iconClassName?: string;
    ariaLabel?: string;
}
declare function PopoverClose({ asChild, className, icon, iconClassName, ariaLabel, children, }: PopoverCloseProps): React$1.JSX.Element;

interface SearchListLocalProps {
    items: SearchListItem[];
    EndActions?: React$1.ReactNode;
    className?: string;
    contentClassName?: string;
    handleSelect: (item: SearchListItem) => void;
    focusOnMount?: boolean;
    createNewProps?: {
        Component: ElementType<{
            data: {
                name: string;
                onDone: () => void;
            };
        }>;
        label?: string;
        renderListItem: (inputText: string) => SearchListItem;
    };
}
declare function SearchListLocal(props: SearchListLocalProps): React$1.JSX.Element;

type ClickHandler = (e: React$1.MouseEvent) => void;
type ListItemRenderer<ListItem> = (item: ListItem, onClick: ClickHandler) => ReactNode;
type CreateNewComponentProps = {
    data: {
        name: string;
        onDone: () => void;
    };
};
type CreateNewComponent = (props: CreateNewComponentProps) => ReactElement | null;
interface SearchableOptionsListProps<ListItem> {
    items: ListItem[] | ListItem[][];
    filterByKey: keyof ListItem;
    renderComponent: ListItemRenderer<ListItem>;
    EndActions?: React$1.ReactNode;
    className?: string;
    handleSelect: (e: React$1.MouseEvent, item: ListItem) => void;
    createNewProps?: {
        Component: CreateNewComponent;
        label?: string;
        renderListItem: (inputText: string) => SearchListItem;
    };
}
declare function createRendererWithNavigationBarItem<ListItem extends {
    disabled?: boolean;
}>(labelKey: keyof ListItem): ListItemRenderer<ListItem>;
declare function SearchableOptionsList<T>(props: SearchableOptionsListProps<T>): React$1.JSX.Element;

interface SearchListLocalPopupProps<T> extends SearchableOptionsListProps<T> {
    children: React$1.ReactNode;
    buttonClassName?: string;
    variant?: 'button-like' | 'plain';
}
declare function SearchListLocalPopup<T>(props: SearchListLocalPopupProps<T>): React$1.JSX.Element;

interface SearchListNetworkProps {
    EndActions?: React$1.ReactNode;
    className?: string;
    contentClassName?: string;
    handleSelect: (item: SearchListItem) => void;
    searchNetwork: (searchTerm: string) => Promise<SearchListItem[]>;
}
declare function SearchListNetwork(props: SearchListNetworkProps): React$1.JSX.Element;

interface SearchListItem {
    title: string;
    description?: string;
    subtitle?: string;
    externalLink?: string;
    meta?: any;
    id: string;
}

interface SelectOption$1<Value extends string | number> {
    label: string;
    iconUrl?: string;
    value: Value;
}
type SelectVariants = "primary" | "secondary";
interface SelectBaseProps<Value extends string> {
    options: SelectOption$1<Value>[];
    multiple?: boolean;
    ariaLabel?: string;
    fullWidth?: boolean;
    classes?: {
        button?: string;
    };
    showIconInOptions?: boolean;
    variant?: SelectVariants;
    disabled?: boolean;
    icon?: SvgSupportedIconProps["icon"];
    arrowIcon?: SvgSupportedIconProps["icon"];
    className?: string;
}
type SingleSelectOnChangeHandler<Value extends string> = (value: Value) => void;
interface SelectSingleProps<Value extends string> extends SelectBaseProps<Value> {
    value?: Value;
    onChange?: SingleSelectOnChangeHandler<Value>;
}
type MultiSelectOnChangeHandler<Value extends string> = (value: Value[]) => void;
interface SelectMultipleProps<Value extends string> extends SelectBaseProps<Value> {
    multiple: true;
    value?: Value[];
    onChange?: MultiSelectOnChangeHandler<Value>;
}
type SelectProps$1<Value extends string> = SelectSingleProps<Value> | SelectMultipleProps<Value>;
declare function Select$1<Value extends string>({ options, ariaLabel, value, onChange, multiple, fullWidth, variant, classes, disabled, icon, showIconInOptions, className, }: SelectProps$1<Value>): React$1.JSX.Element;

interface SwitchConfig {
    id: string;
    label: string;
    icon: SvgSupportedIconProps['icon'];
}
interface SwitchProps {
    orientation?: 'vertical' | 'horizontal';
    configList: SwitchConfig[];
    onChange: (id: SwitchConfig['id']) => void;
    activeId: string;
}
declare function Switch({ orientation, configList, onChange, activeId, }: SwitchProps): React$1.JSX.Element;

type RoundedSides = 'left' | 'right' | 'top' | 'bottom';
interface SwitchButtonProps extends SwitchConfig, Pick<SwitchProps, 'onChange'> {
    isActive: boolean;
    roundSide?: RoundedSides;
}
declare function SwitchButton({ id, label, icon, onChange, isActive, roundSide, }: SwitchButtonProps): React$1.JSX.Element;

type SizeVariants = 'small' | 'large';
type TabVariants = 'primary' | 'secondary';
type Router = {
    push: (link: string) => unknown | Promise<unknown>;
    [key: string | number]: unknown;
};
interface TabButtonBaseProps {
    label: string;
    isActive?: boolean;
    size?: SizeVariants;
    variant?: TabVariants;
    icon?: SvgSupportedIconProps['icon'];
    className?: string;
    onContextMenu?: (e: React$1.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
    LinkComponent?: React$1.ElementType;
    router?: Router;
}
interface TabLinkButtonProps extends TabButtonBaseProps {
    link: string;
}
interface TabButtonProps$1<T = string> extends TabButtonBaseProps {
    value: T;
    onClick: (id: T) => void | Promise<void>;
}
declare function TabButton$1<T>({ label, isActive, size, variant, icon, className: cn, router, LinkComponent: Link, ...differentiatorProps }: TabButtonProps$1<T> | TabLinkButtonProps): React$1.JSX.Element;

interface TagProps$1 {
    variant: string;
    label: string;
    icon?: SvgSupportedIconProps['icon'];
}
declare function Tag$1({ label, variant, icon }: TagProps$1): React$1.JSX.Element;

type TextInputVariants = 'primary';
interface TextInputBaseProps {
    onChange: React$1.ChangeEventHandler<HTMLInputElement>;
    variant?: TextInputVariants;
    onIconClick?: (e: React$1.MouseEvent<HTMLButtonElement>, icon: 'start' | 'end') => void;
    startIcon?: SvgSupportedIconProps['icon'];
    id?: string;
    endIcon?: SvgSupportedIconProps['icon'];
    className?: string;
    inputProps?: Omit<HTMLProps<HTMLInputElement>, 'type' | 'onChange' | 'value' | 'placeholder'>;
    type?: 'password' | 'number' | 'text' | 'date';
    value?: HTMLProps<HTMLInputElement>['value'];
    placeholder?: string;
    disabled?: boolean;
    iconButtonClassName?: string;
    isLoading?: boolean;
}

interface ExpandableTextInputProps extends TextInputBaseProps {
    onExpandChange?: (isExpanded: boolean) => void;
    expandedByDefault?: boolean;
}

interface TextInputProps extends TextInputBaseProps, ExpandableTextInputProps {
    isExpandable?: boolean;
}
declare function TextInput({ isExpandable, ...props }: TextInputProps): React$1.JSX.Element;

interface ToastProviderProps extends PropsWithChildren {
    duration?: number;
    swipeDirection?: RxToast.ToastProviderProps["swipeDirection"];
    swipeThreshold?: number;
    label?: string;
}
declare function ToastProvider({ duration, swipeDirection, swipeThreshold, label, children, }: ToastProviderProps): React$1.JSX.Element;

type ToastViewportPosition = "top-left" | "top-right" | "top-center" | "bottom-left" | "bottom-right" | "bottom-center";
interface ToastViewportProps {
    className?: string;
    position?: ToastViewportPosition;
    hotkey?: string[];
    label?: string;
}
declare function ToastViewport({ className, position, hotkey, label, }: ToastViewportProps): React$1.JSX.Element;

type ToastVariants = "info" | "success" | "warning" | "error";
interface ToastProps extends PropsWithChildren {
    variant?: ToastVariants;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    duration?: number;
    className?: string;
    type?: "foreground" | "background";
}
declare function Toast({ variant, open, defaultOpen, onOpenChange, duration, className, type, children, }: ToastProps): React$1.JSX.Element;

interface ToastTitleProps extends PropsWithChildren {
    className?: string;
    typographyVariant?: TypographyVariants;
}
declare function ToastTitle({ className, typographyVariant, children, }: ToastTitleProps): React$1.JSX.Element;

interface ToastDescriptionProps extends PropsWithChildren {
    className?: string;
    typographyVariant?: TypographyVariants;
}
declare function ToastDescription({ className, typographyVariant, children, }: ToastDescriptionProps): React$1.JSX.Element;

interface ToastActionProps extends PropsWithChildren {
    altText: string;
    asChild?: boolean;
    className?: string;
}
declare function ToastAction({ altText, asChild, className, children, }: ToastActionProps): React$1.JSX.Element;

interface ToastCloseProps extends PropsWithChildren {
    asChild?: boolean;
    className?: string;
    icon?: SvgSupportedIconProps["icon"];
    iconClassName?: string;
    ariaLabel?: string;
}
declare function ToastClose({ asChild, className, icon, iconClassName, ariaLabel, children, }: ToastCloseProps): React$1.JSX.Element;

interface ToggleProps {
    onToggle: () => void;
    isActive: boolean;
}
declare function Toggle({ isActive, onToggle }: ToggleProps): React$1.JSX.Element;

type VerticalSpacerSize = 'xxxxs' | 'xxxs' | 'xxs' | 'xs' | 's' | 'm' | 'l' | 'xl' | 'xxl' | 'xxxl' | 'xxxxl';
interface VerticalSpacerProps {
    size: VerticalSpacerSize;
    isFlexChild?: boolean;
}
declare function VerticalSpacer({ size, isFlexChild }: VerticalSpacerProps): React$1.JSX.Element;

interface NavigationBarProps {
    header?: ReactNode;
    footer?: ReactNode;
    children: ReactNode;
    className?: string;
    /** Render as <ul> by default; set to false to render as a <div> for non-list contexts. */
    asList?: boolean;
}
declare function NavigationBar({ header, footer, children, className, asList, }: NavigationBarProps): React$1.JSX.Element;

type NavigationBarVariant = 'primary' | 'secondary';
type NavigationBarSpacing = 0 | 1 | 2;
interface NavigationBarItemClasses {
    root?: string;
    textLeft?: string;
    textRight?: string;
    startIcon?: string;
    endIcon?: string;
}
interface NavigationBarOption {
    id: string;
    label: ReactNode;
    icon?: ReactNode;
}

interface NavigationBarHeaderProps {
    contentLeft: ReactNode;
    contentRight?: ReactNode;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    variant?: NavigationBarVariant;
    spacing?: NavigationBarSpacing;
    className?: string;
    onClick?: () => void;
}
declare function NavigationBarHeader({ contentLeft, contentRight, startIcon, endIcon, variant, spacing, className, onClick, }: NavigationBarHeaderProps): React$1.JSX.Element;

interface NavigationBarItemProps {
    textLeft: ReactNode;
    textRight?: ReactNode;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    classes?: NavigationBarItemClasses;
    className?: string;
    variant?: NavigationBarVariant;
    spacing?: NavigationBarSpacing;
    leftIndent?: number;
    isActive?: boolean;
    disabled?: boolean;
    onClick?: React$1.MouseEventHandler<HTMLLIElement>;
    onStartIconClick?: React$1.MouseEventHandler<HTMLButtonElement>;
    onContextMenu?: React$1.MouseEventHandler<HTMLLIElement>;
    /** Optional renderer to wrap the item in a link (e.g., Next/Link, react-router Link). */
    renderLink?: (children: ReactNode, itemProps: {
        className: string;
        style: React$1.CSSProperties;
        onClick?: React$1.MouseEventHandler<HTMLElement>;
        onContextMenu?: React$1.MouseEventHandler<HTMLElement>;
    }) => ReactNode;
    /** When the label overflows, an external tooltip wrapper can be triggered via this callback. */
    onOverflowChange?: (isOverflowing: boolean) => void;
}
declare const NavigationBarItem: React$1.ForwardRefExoticComponent<NavigationBarItemProps & React$1.RefAttributes<HTMLLIElement>>;

type TabSize = 'small' | 'large';
type TabVariant = 'primary' | 'secondary';
interface TabButtonProps<TValue = string> {
    label: ReactNode;
    value: TValue;
    isActive?: boolean;
    size?: TabSize;
    variant?: TabVariant;
    icon?: ReactNode;
    isPending?: boolean;
    className?: string;
    onClick?: (value: TValue) => void;
    onContextMenu?: (e: React$1.MouseEvent<HTMLButtonElement>) => void;
}
declare function TabButton<TValue = string>({ label, value, isActive, size, variant, icon, isPending, className, onClick, onContextMenu, }: TabButtonProps<TValue>): React$1.JSX.Element;

interface TabDescriptor<TValue = string> {
    label: ReactNode;
    value: TValue;
    icon?: ReactNode;
    disabled?: boolean;
}
interface TabBarProps<TValue = string> {
    tabs: TabDescriptor<TValue>[];
    activeValue: TValue;
    onTabChange: (value: TValue) => void;
    variant?: TabVariant;
    className?: string;
    /** 'scroll' shows a horizontal overflow scroller; 'wrap' allows tabs to wrap. */
    overflow?: 'scroll' | 'wrap';
    /** Optional sticky offset (px). Caller controls whether to make it sticky. */
    isSticky?: boolean;
    stickToTopThreshold?: number;
    disableBorder?: boolean;
    /** Optional renderer for cases where each tab should be a link (e.g., url-linked tabs). */
    renderTab?: (tab: TabDescriptor<TValue>, isActive: boolean, defaultProps: {
        className: string;
    }) => ReactNode;
}
declare function TabBar<TValue = string>({ tabs, activeValue, onTabChange, variant, className, overflow, isSticky, stickToTopThreshold, disableBorder, renderTab, }: TabBarProps<TValue>): React$1.JSX.Element;

interface TabContentProps<TValue = string> {
    value: TValue;
    activeValue: TValue;
    children: ReactNode;
    className?: string;
    /** When true, the content stays mounted but is hidden when inactive. */
    keepMounted?: boolean;
}
declare function TabContent<TValue = string>({ value, activeValue, children, className, keepMounted, }: TabContentProps<TValue>): React$1.JSX.Element | null;

interface MenuOption {
    id: string;
    label: ReactNode;
    icon?: ReactNode;
    endText?: ReactNode;
    endIcon?: ReactNode;
    disabled?: boolean;
}
type MenuItemDescriptor = MenuOption | {
    divider: true;
};
interface MenuProps {
    options: MenuItemDescriptor[];
    label?: ReactNode;
    className?: string;
    onSelect?: (id: string, e: React$1.MouseEvent<HTMLButtonElement>) => void;
}
declare function Menu({ options, label, className, onSelect }: MenuProps): React$1.JSX.Element;

type SelectVariant = 'primary' | 'secondary';
interface SelectOption<TValue extends string = string> {
    value: TValue;
    label: ReactNode;
    iconUrl?: string;
    icon?: ReactNode;
    disabled?: boolean;
}
interface SelectClasses {
    root?: string;
    trigger?: string;
    popover?: string;
    option?: string;
}

interface SelectProps<TValue extends string = string> {
    options: SelectOption<TValue>[];
    value?: TValue;
    onChange?: (value: TValue) => void;
    placeholder?: string;
    disabled?: boolean;
    fullWidth?: boolean;
    variant?: SelectVariant;
    ariaLabel?: string;
    classes?: SelectClasses;
    className?: string;
    triggerIcon?: ReactNode;
    arrowIcon?: ReactNode;
    /** Renders the option row. Defaults to label-only. */
    renderOption?: (option: SelectOption<TValue>, isActive: boolean) => ReactNode;
    onClearSelection?: () => void;
}
declare function Select<TValue extends string = string>({ options, value, onChange, placeholder, disabled, fullWidth, variant, ariaLabel, classes, className, triggerIcon, arrowIcon, renderOption, onClearSelection, }: SelectProps<TValue>): React$1.JSX.Element;

interface MultiSelectProps<TValue extends string = string> {
    options: SelectOption<TValue>[];
    value?: TValue[];
    onChange?: (value: TValue[]) => void;
    placeholder?: string;
    disabled?: boolean;
    fullWidth?: boolean;
    variant?: SelectVariant;
    ariaLabel?: string;
    classes?: SelectClasses;
    className?: string;
    triggerIcon?: ReactNode;
    arrowIcon?: ReactNode;
    renderTriggerLabel?: (selected: SelectOption<TValue>[]) => ReactNode;
    renderOption?: (option: SelectOption<TValue>, isActive: boolean) => ReactNode;
}
declare function MultiSelect<TValue extends string = string>({ options, value, onChange, placeholder, disabled, fullWidth, variant, ariaLabel, classes, className, triggerIcon, arrowIcon, renderTriggerLabel, renderOption, }: MultiSelectProps<TValue>): React$1.JSX.Element;

interface DataTableColumn<TRow extends object> {
    /** Stable column id (unique). */
    id: string;
    /** Header label or renderer. */
    header: ReactNode | ((column: DataTableColumn<TRow>) => ReactNode);
    /** Accessor key on the row. Optional when using `renderCell`. */
    accessor?: keyof TRow;
    /** Custom cell renderer. Receives the row and the column. */
    renderCell?: (row: TRow, column: DataTableColumn<TRow>, rowIndex: number) => ReactNode;
    /** Default cell width in px. */
    size?: number;
    /** Show a vertical divider after this column. */
    showDivider?: boolean;
    /** Sticky column? */
    sticky?: 'left' | 'right';
    /** Optional alignment. */
    align?: 'left' | 'center' | 'right';
}
interface DataTableClasses {
    root?: string;
    thead?: string;
    tbody?: string;
    tr?: string;
    th?: string;
    td?: string;
}
type DataTableCellHeight = 'compact' | 'normal' | 'comfortable';

interface DataTableProps<TRow extends object> {
    rows: TRow[];
    columns: DataTableColumn<TRow>[];
    /** Stable id for a row. Defaults to its index. */
    getRowId?: (row: TRow, index: number) => string;
    classes?: DataTableClasses;
    cellHeight?: DataTableCellHeight;
    showVerticalDividers?: boolean;
    stickyHeader?: boolean;
    isAllItemsChecked?: boolean;
    onSelectAllToggle?: (checked: boolean) => void;
    selectedRowIds?: ReadonlySet<string>;
    onRowSelect?: (rowId: string, checked: boolean) => void;
    onRowClick?: (row: TRow, rowIndex: number) => void;
    onOpenRow?: (row: TRow, rowIndex: number) => void;
    emptyState?: ReactNode;
    /** Optional content rendered above all rows but inside the scroll container (e.g., toolbars). */
    topSlot?: ReactNode;
    /** Optional content rendered below the rows (e.g., load more). */
    bottomSlot?: ReactNode;
}
declare function DataTable<TRow extends object>({ rows, columns, getRowId, classes, cellHeight, showVerticalDividers, stickyHeader, isAllItemsChecked, onSelectAllToggle, selectedRowIds, onRowSelect, onRowClick, onOpenRow, emptyState, topSlot, bottomSlot, }: DataTableProps<TRow>): React$1.JSX.Element;

type GridGapSize = 'none' | 'extraSmall' | 'small' | 'normal' | 'large' | 'extraLarge';
interface GridViewProps<TItem> {
    items: TItem[];
    renderItem: (item: TItem, index: number) => ReactNode;
    /** Number of columns. Defaults to 3. */
    columns?: number;
    gapSize?: GridGapSize;
    className?: string;
    emptyState?: ReactNode;
    getItemKey?: (item: TItem, index: number) => string | number;
}
declare function GridView<TItem>({ items, renderItem, columns, gapSize, className, emptyState, getItemKey, }: GridViewProps<TItem>): React$1.JSX.Element;

interface SuggestionList {
    label: string;
    suggestions: SuggestionItem[];
}
interface SuggestionItem {
    label: string;
    value: string;
    tooltip?: string;
    subSuggestions?: SuggestionList;
}
type FlattenedList = {
    labels: string[];
    values: string[];
}[];
declare enum ListPosValues {
    left = "left",
    right = "right"
}

interface SearchAndSelectProps {
    label?: string;
    suggestionList: SuggestionList;
    onSuggestionSelection: (suggestionValue: string) => void;
    onSearchValueChange: (searchValue: string) => void;
    flat?: boolean;
    searchValue?: string;
    listClass?: string;
    selectedValue?: string[];
    clearSelectedValue?: () => void;
    allowArbitraryValue?: boolean;
    onClose?: () => void;
    customLeftButtonsConfig?: ButtonProps[];
}
declare const SearchAndSelect: FC<SearchAndSelectProps>;

interface SelectButtonProps {
    label: string;
    defaultOptionLabel: string;
    options: SelectOption$1<string | number>[];
    value?: string;
    isLoading?: boolean;
    classes?: {
        label?: string;
    };
    onSuggestionSelection: (suggestionValue: string) => void;
}
declare const SelectButton: FC<SelectButtonProps>;

type OverlaySearchHeaderVariants = 'largeNavigation' | 'large' | 'small';
interface OverlaySearchHeaderProps {
    header: string | React$1.ReactNode;
    onClose?: () => void;
    variant?: OverlaySearchHeaderVariants;
    leftButtonsConfig?: ButtonProps[];
    rightButtonsConfig?: ButtonProps[];
    onSearchValueChange: (newValue: string) => void;
    searchValue?: string;
    inputProps?: TextInputBaseProps['inputProps'];
}
declare function OverlaySearchHeader({ header, onClose, leftButtonsConfig, rightButtonsConfig, variant, onSearchValueChange, searchValue, inputProps, }: OverlaySearchHeaderProps): React$1.JSX.Element;

interface SuggestionItemProps extends SuggestionItem {
    onClick: (suggestionItem: SuggestionItem, level: -1 | 0) => void;
    level: -1 | 0;
    selected?: boolean;
    disabled?: boolean;
    isFocused?: boolean;
}
declare const SuggestionListItem: FC<SuggestionItemProps>;

interface FlattenedListItemProps {
    labels: string[];
    values: string[];
    onClick: (suggestionItem: SuggestionItem, level: 0) => void;
    isFocused?: boolean;
}
declare const FlattenedListItem: FC<FlattenedListItemProps>;

declare const SEARCH_SELECT_SEPARATOR = "~";
declare const isValueInListShallow: (suggestionList: SuggestionList, value: string, strict?: boolean) => boolean;
declare const isValueInListDeep: (suggestionList: SuggestionList, value: string, strict?: boolean) => boolean;
declare const filterSortSuggestions: (suggestionList: SuggestionList, searchValue: string) => SuggestionItem[];
declare const getList: (suggestionList: SuggestionList, value: string) => SuggestionList | undefined;
declare const createFlattenedList: (suggestionList: SuggestionList) => FlattenedList;
interface HierarchicalSelectOption {
    value: string | number;
    label: string;
    parents?: (string | number)[];
    showAtTopLevel?: boolean;
}
declare function buildSuggestionListFromSelectOptions(selectOptions: HierarchicalSelectOption[], parent?: string | number, label?: string): SuggestionList;
declare function getLabel(suggestionList: SuggestionList, path: string[]): string;

type KeyboardNavState = {
    listPos: ListPosValues;
    itemIndex: number;
} | undefined;
declare function useKeyboardNavigationState(inputRef: RefObject<HTMLInputElement | null>, onSuggestionSelection: (selectionValue: string) => void, handleBack: () => void, suggestionList: SuggestionList, setSelectedPath: Dispatch<SetStateAction<string | undefined>>, flat?: boolean, flattenedList?: FlattenedList, parentList?: SuggestionList, list?: SuggestionList, selectedPath?: string): {
    handleKeyboardNavigation: (e: React.KeyboardEvent<HTMLDivElement>) => void;
    keyboardNavState: KeyboardNavState;
};

interface CenteredCircularProgressProps {
    variant?: 'primary' | 'secondary' | 'dark' | 'light';
    centered?: boolean;
}
declare const CenteredCircularProgress: FC<CenteredCircularProgressProps>;

declare const FOOTER_HEIGHT = 400;
declare function Footer(): React$1.JSX.Element;

interface FullScreenOverlayLoaderProps {
    message?: string;
}
declare function FullScreenOverlayLoader(props: FullScreenOverlayLoaderProps): React$1.JSX.Element;

interface IImageProps extends Omit<React$1.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
    src: string;
    fallbackSrc?: string;
    showBrokenState?: boolean;
}
declare const ImageLoader: FC<IImageProps>;

interface LoadMoreButtonProps {
    onClick?: () => void;
    disabled?: boolean;
    loading?: boolean;
    children?: ReactNode;
    className?: string;
}
declare const LoadMoreButton: FC<LoadMoreButtonProps>;

interface LoadingIndicatorProps {
    message?: string;
}
declare const LoadingIndicator: FC<LoadingIndicatorProps>;

interface NoResultsProps {
    className?: string;
    message?: string;
}
declare const NoResults: FC<NoResultsProps>;

interface OTPInputProps {
    length: number;
    onChange: (otp: string) => void;
}
declare const OTPInput: React$1.FC<OTPInputProps>;

interface PageColumnsProps {
    children: React$1.ReactNode;
    className?: string;
    ref?: React$1.RefObject<HTMLDivElement>;
}
declare function PageColumns({ children, className, ref }: PageColumnsProps): React$1.JSX.Element;

interface PageContentSectionProps {
    children: React$1.ReactNode;
    className?: string;
    type?: 'spaced-out' | 'compact' | 'extra-compact';
    containerClassName?: string;
}
declare const PageContentSection: React$1.ForwardRefExoticComponent<PageContentSectionProps & React$1.RefAttributes<HTMLDivElement>>;

interface PageContentOverflowSectionProps {
    children: React$1.ReactNode;
    className?: string;
}
declare function PageContentOverflowSection({ children, className, }: PageContentOverflowSectionProps): React$1.JSX.Element;

interface PoweredByComakeProps {
    className?: string;
}
declare function PoweredByComake(props: PoweredByComakeProps): React$1.JSX.Element;

interface StatusBarProps {
    className?: string;
    status: number;
}
interface RatingBarProps {
    className?: string;
    icon: SvgSupportedIconProps['icon'];
    rating: string;
    bar: number;
    text: string;
    linkUrl?: string;
}
declare const RatingBar: FC<RatingBarProps>;

interface RenameViewProps {
    id: string;
    name: string;
    onRename: (id: string, newName: string) => Promise<void>;
}
declare function RenameView({ id, name, onRename }: RenameViewProps): React$1.JSX.Element;

interface SectionHeaderProps {
    label?: string;
    type?: 'title-with-actions' | 'header';
    leftAlignedChildren?: React$1.ReactNode;
    rightAlignedChildren?: React$1.ReactNode;
    className?: string;
    shouldAddVerticalSpacers?: boolean;
}
declare function SectionHeader({ label, type, leftAlignedChildren, rightAlignedChildren, className, shouldAddVerticalSpacers, }: SectionHeaderProps): React$1.JSX.Element;

interface TabButtonWithCountProps<T = string> {
    activeTab: T;
    value: T;
    setTab: (tab: T) => void;
    label: string;
    /** When set, shown next to the label. Omit for tabs without a badge. */
    count?: number;
    id?: string;
    role?: React$1.AriaRole;
    'aria-selected'?: boolean;
    'aria-controls'?: string;
    tabIndex?: number;
    onKeyDown?: React$1.KeyboardEventHandler<HTMLButtonElement>;
    className?: string;
}
declare function TabButtonWithCount<T>(props: TabButtonWithCountProps<T>): React$1.JSX.Element;

interface TagProps {
    variant?: string;
    label: string;
    icon?: SvgSupportedIconProps['icon'];
    className?: string;
}
declare function Tag({ label, variant, icon, className }: TagProps): React$1.JSX.Element;

interface UserAvatarProps {
    username: string;
    size?: 'sm' | 'md' | 'lg';
}
declare const UserAvatar: FC<UserAvatarProps>;

interface LabelValue<TValue = string> {
    label: string;
    value: TValue;
}

interface ViewSwitcherProps<T extends string> {
    onViewChange: (view: T) => void;
    view: T;
    views?: LabelValue<T>[];
    className?: string;
}
declare function ViewSwitcher<T extends string>({ onViewChange, view, views, className, }: ViewSwitcherProps<T>): React$1.JSX.Element;

interface AccordionProps {
    className?: string;
    description: React$1.ReactElement;
    summary: React$1.ReactElement;
    isOpen?: boolean;
    onStateChange?: (open: boolean) => void | Promise<void>;
}
declare const Accordion: FC<AccordionProps>;

interface DrawerProps extends PropsWithChildren {
    open: boolean;
    title?: string;
    onClose: () => void;
    direction?: 'left' | 'right';
    width?: string;
    className?: string;
}
declare const Drawer: FC<DrawerProps>;

interface EntityImageGalleryProps {
    images: string[];
    className?: string;
    onImageClick?: (index: number) => void;
}
declare const EntityImageGallery: FC<EntityImageGalleryProps>;

interface NativeCarouselProps<T = unknown> {
    items: T[];
    renderItem: (item: T, index: number) => React$1.ReactNode;
    rootClassName?: string;
    itemClassName?: string | ((item: T) => string);
    arrowButtonClassName?: string;
    snap?: boolean;
}
declare function NativeCarousel<T>(props: NativeCarouselProps<T>): React$1.JSX.Element;

interface DocIconProps {
    className?: string;
}
declare const DocIcon: FC<DocIconProps>;

interface FolderIconProps {
    className?: string;
}
declare const FolderIcon: FC<FolderIconProps>;

interface EventPinProps {
    className?: string;
}
declare const EventPin: FC<EventPinProps>;

interface PlacePinProps {
    className?: string;
}
declare const PlacePin: FC<PlacePinProps>;

declare const index_d_Accordion: typeof Accordion;
type index_d_AccordionProps = AccordionProps;
declare const index_d_CenteredCircularProgress: typeof CenteredCircularProgress;
type index_d_CenteredCircularProgressProps = CenteredCircularProgressProps;
declare const index_d_DataTable: typeof DataTable;
type index_d_DataTableCellHeight = DataTableCellHeight;
type index_d_DataTableClasses = DataTableClasses;
type index_d_DataTableColumn<TRow extends object> = DataTableColumn<TRow>;
type index_d_DataTableProps<TRow extends object> = DataTableProps<TRow>;
declare const index_d_DocIcon: typeof DocIcon;
type index_d_DocIconProps = DocIconProps;
declare const index_d_Drawer: typeof Drawer;
type index_d_DrawerProps = DrawerProps;
declare const index_d_EntityImageGallery: typeof EntityImageGallery;
type index_d_EntityImageGalleryProps = EntityImageGalleryProps;
declare const index_d_EventPin: typeof EventPin;
type index_d_EventPinProps = EventPinProps;
declare const index_d_FOOTER_HEIGHT: typeof FOOTER_HEIGHT;
type index_d_FlattenedList = FlattenedList;
declare const index_d_FlattenedListItem: typeof FlattenedListItem;
declare const index_d_FolderIcon: typeof FolderIcon;
type index_d_FolderIconProps = FolderIconProps;
declare const index_d_Footer: typeof Footer;
declare const index_d_FullScreenOverlayLoader: typeof FullScreenOverlayLoader;
type index_d_FullScreenOverlayLoaderProps = FullScreenOverlayLoaderProps;
type index_d_GridGapSize = GridGapSize;
declare const index_d_GridView: typeof GridView;
type index_d_GridViewProps<TItem> = GridViewProps<TItem>;
type index_d_IImageProps = IImageProps;
declare const index_d_ImageLoader: typeof ImageLoader;
type index_d_ListPosValues = ListPosValues;
declare const index_d_ListPosValues: typeof ListPosValues;
declare const index_d_LoadMoreButton: typeof LoadMoreButton;
type index_d_LoadMoreButtonProps = LoadMoreButtonProps;
declare const index_d_LoadingIndicator: typeof LoadingIndicator;
type index_d_LoadingIndicatorProps = LoadingIndicatorProps;
declare const index_d_Menu: typeof Menu;
type index_d_MenuItemDescriptor = MenuItemDescriptor;
type index_d_MenuOption = MenuOption;
type index_d_MenuProps = MenuProps;
declare const index_d_MultiSelect: typeof MultiSelect;
type index_d_MultiSelectProps<TValue extends string = string> = MultiSelectProps<TValue>;
declare const index_d_NativeCarousel: typeof NativeCarousel;
type index_d_NativeCarouselProps<T = unknown> = NativeCarouselProps<T>;
declare const index_d_NavigationBar: typeof NavigationBar;
declare const index_d_NavigationBarHeader: typeof NavigationBarHeader;
type index_d_NavigationBarHeaderProps = NavigationBarHeaderProps;
declare const index_d_NavigationBarItem: typeof NavigationBarItem;
type index_d_NavigationBarItemClasses = NavigationBarItemClasses;
type index_d_NavigationBarItemProps = NavigationBarItemProps;
type index_d_NavigationBarOption = NavigationBarOption;
type index_d_NavigationBarProps = NavigationBarProps;
type index_d_NavigationBarSpacing = NavigationBarSpacing;
type index_d_NavigationBarVariant = NavigationBarVariant;
declare const index_d_NoResults: typeof NoResults;
type index_d_NoResultsProps = NoResultsProps;
declare const index_d_OverlaySearchHeader: typeof OverlaySearchHeader;
type index_d_OverlaySearchHeaderProps = OverlaySearchHeaderProps;
declare const index_d_PageColumns: typeof PageColumns;
declare const index_d_PageContentOverflowSection: typeof PageContentOverflowSection;
type index_d_PageContentOverflowSectionProps = PageContentOverflowSectionProps;
declare const index_d_PageContentSection: typeof PageContentSection;
type index_d_PageContentSectionProps = PageContentSectionProps;
declare const index_d_PlacePin: typeof PlacePin;
type index_d_PlacePinProps = PlacePinProps;
declare const index_d_PoweredByComake: typeof PoweredByComake;
type index_d_PoweredByComakeProps = PoweredByComakeProps;
declare const index_d_RatingBar: typeof RatingBar;
type index_d_RatingBarProps = RatingBarProps;
declare const index_d_RenameView: typeof RenameView;
type index_d_RenameViewProps = RenameViewProps;
declare const index_d_SEARCH_SELECT_SEPARATOR: typeof SEARCH_SELECT_SEPARATOR;
declare const index_d_SearchAndSelect: typeof SearchAndSelect;
type index_d_SearchAndSelectProps = SearchAndSelectProps;
declare const index_d_SectionHeader: typeof SectionHeader;
type index_d_SectionHeaderProps = SectionHeaderProps;
declare const index_d_Select: typeof Select;
declare const index_d_SelectButton: typeof SelectButton;
type index_d_SelectButtonProps = SelectButtonProps;
type index_d_SelectClasses = SelectClasses;
type index_d_SelectOption<TValue extends string = string> = SelectOption<TValue>;
type index_d_SelectProps<TValue extends string = string> = SelectProps<TValue>;
type index_d_SelectVariant = SelectVariant;
type index_d_StatusBarProps = StatusBarProps;
type index_d_SuggestionItem = SuggestionItem;
type index_d_SuggestionList = SuggestionList;
declare const index_d_SuggestionListItem: typeof SuggestionListItem;
declare const index_d_TabBar: typeof TabBar;
type index_d_TabBarProps<TValue = string> = TabBarProps<TValue>;
declare const index_d_TabButton: typeof TabButton;
type index_d_TabButtonProps<TValue = string> = TabButtonProps<TValue>;
declare const index_d_TabButtonWithCount: typeof TabButtonWithCount;
type index_d_TabButtonWithCountProps<T = string> = TabButtonWithCountProps<T>;
declare const index_d_TabContent: typeof TabContent;
type index_d_TabContentProps<TValue = string> = TabContentProps<TValue>;
type index_d_TabDescriptor<TValue = string> = TabDescriptor<TValue>;
type index_d_TabSize = TabSize;
type index_d_TabVariant = TabVariant;
declare const index_d_Tag: typeof Tag;
type index_d_TagProps = TagProps;
declare const index_d_UserAvatar: typeof UserAvatar;
declare const index_d_ViewSwitcher: typeof ViewSwitcher;
type index_d_ViewSwitcherProps<T extends string> = ViewSwitcherProps<T>;
declare const index_d_buildSuggestionListFromSelectOptions: typeof buildSuggestionListFromSelectOptions;
declare const index_d_createFlattenedList: typeof createFlattenedList;
declare const index_d_filterSortSuggestions: typeof filterSortSuggestions;
declare const index_d_getLabel: typeof getLabel;
declare const index_d_getList: typeof getList;
declare const index_d_isValueInListDeep: typeof isValueInListDeep;
declare const index_d_isValueInListShallow: typeof isValueInListShallow;
declare const index_d_useKeyboardNavigationState: typeof useKeyboardNavigationState;
declare namespace index_d {
  export { index_d_Accordion as Accordion, type index_d_AccordionProps as AccordionProps, index_d_CenteredCircularProgress as CenteredCircularProgress, type index_d_CenteredCircularProgressProps as CenteredCircularProgressProps, index_d_DataTable as DataTable, type index_d_DataTableCellHeight as DataTableCellHeight, type index_d_DataTableClasses as DataTableClasses, type index_d_DataTableColumn as DataTableColumn, type index_d_DataTableProps as DataTableProps, index_d_DocIcon as DocIcon, type index_d_DocIconProps as DocIconProps, index_d_Drawer as Drawer, type index_d_DrawerProps as DrawerProps, index_d_EntityImageGallery as EntityImageGallery, type index_d_EntityImageGalleryProps as EntityImageGalleryProps, index_d_EventPin as EventPin, type index_d_EventPinProps as EventPinProps, index_d_FOOTER_HEIGHT as FOOTER_HEIGHT, type index_d_FlattenedList as FlattenedList, index_d_FlattenedListItem as FlattenedListItem, index_d_FolderIcon as FolderIcon, type index_d_FolderIconProps as FolderIconProps, index_d_Footer as Footer, index_d_FullScreenOverlayLoader as FullScreenOverlayLoader, type index_d_FullScreenOverlayLoaderProps as FullScreenOverlayLoaderProps, type index_d_GridGapSize as GridGapSize, index_d_GridView as GridView, type index_d_GridViewProps as GridViewProps, type index_d_IImageProps as IImageProps, index_d_ImageLoader as ImageLoader, index_d_ListPosValues as ListPosValues, index_d_LoadMoreButton as LoadMoreButton, type index_d_LoadMoreButtonProps as LoadMoreButtonProps, index_d_LoadingIndicator as LoadingIndicator, type index_d_LoadingIndicatorProps as LoadingIndicatorProps, index_d_Menu as Menu, type index_d_MenuItemDescriptor as MenuItemDescriptor, type index_d_MenuOption as MenuOption, type index_d_MenuProps as MenuProps, index_d_MultiSelect as MultiSelect, type index_d_MultiSelectProps as MultiSelectProps, index_d_NativeCarousel as NativeCarousel, type index_d_NativeCarouselProps as NativeCarouselProps, index_d_NavigationBar as NavigationBar, index_d_NavigationBarHeader as NavigationBarHeader, type index_d_NavigationBarHeaderProps as NavigationBarHeaderProps, index_d_NavigationBarItem as NavigationBarItem, type index_d_NavigationBarItemClasses as NavigationBarItemClasses, type index_d_NavigationBarItemProps as NavigationBarItemProps, type index_d_NavigationBarOption as NavigationBarOption, type index_d_NavigationBarProps as NavigationBarProps, type index_d_NavigationBarSpacing as NavigationBarSpacing, type index_d_NavigationBarVariant as NavigationBarVariant, index_d_NoResults as NoResults, type index_d_NoResultsProps as NoResultsProps, OTPInput as OtpInput, index_d_OverlaySearchHeader as OverlaySearchHeader, type index_d_OverlaySearchHeaderProps as OverlaySearchHeaderProps, index_d_PageColumns as PageColumns, index_d_PageContentOverflowSection as PageContentOverflowSection, type index_d_PageContentOverflowSectionProps as PageContentOverflowSectionProps, index_d_PageContentSection as PageContentSection, type index_d_PageContentSectionProps as PageContentSectionProps, index_d_PlacePin as PlacePin, type index_d_PlacePinProps as PlacePinProps, index_d_PoweredByComake as PoweredByComake, type index_d_PoweredByComakeProps as PoweredByComakeProps, index_d_RatingBar as RatingBar, type index_d_RatingBarProps as RatingBarProps, index_d_RenameView as RenameView, type index_d_RenameViewProps as RenameViewProps, index_d_SEARCH_SELECT_SEPARATOR as SEARCH_SELECT_SEPARATOR, index_d_SearchAndSelect as SearchAndSelect, type index_d_SearchAndSelectProps as SearchAndSelectProps, index_d_SectionHeader as SectionHeader, type index_d_SectionHeaderProps as SectionHeaderProps, index_d_Select as Select, index_d_SelectButton as SelectButton, type index_d_SelectButtonProps as SelectButtonProps, type index_d_SelectClasses as SelectClasses, type index_d_SelectOption as SelectOption, type index_d_SelectProps as SelectProps, type index_d_SelectVariant as SelectVariant, type index_d_StatusBarProps as StatusBarProps, type index_d_SuggestionItem as SuggestionItem, type index_d_SuggestionList as SuggestionList, index_d_SuggestionListItem as SuggestionListItem, index_d_TabBar as TabBar, type index_d_TabBarProps as TabBarProps, index_d_TabButton as TabButton, type index_d_TabButtonProps as TabButtonProps, index_d_TabButtonWithCount as TabButtonWithCount, type index_d_TabButtonWithCountProps as TabButtonWithCountProps, index_d_TabContent as TabContent, type index_d_TabContentProps as TabContentProps, type index_d_TabDescriptor as TabDescriptor, type index_d_TabSize as TabSize, type index_d_TabVariant as TabVariant, index_d_Tag as Tag, type index_d_TagProps as TagProps, index_d_UserAvatar as UserAvatar, index_d_ViewSwitcher as ViewSwitcher, type index_d_ViewSwitcherProps as ViewSwitcherProps, index_d_buildSuggestionListFromSelectOptions as buildSuggestionListFromSelectOptions, index_d_createFlattenedList as createFlattenedList, index_d_filterSortSuggestions as filterSortSuggestions, index_d_getLabel as getLabel, index_d_getList as getList, index_d_isValueInListDeep as isValueInListDeep, index_d_isValueInListShallow as isValueInListShallow, index_d_useKeyboardNavigationState as useKeyboardNavigationState };
}

declare const MOBILE_BREAKPOINT_PX = 768;
declare function useMediaQuery(query: string): boolean;
declare function useIsMobile(breakpointPx?: number): boolean;

declare function useClickAway<T extends HTMLElement>(ref: RefObject<T>, handler: (event: MouseEvent | TouchEvent) => void, active?: boolean): void;

type ClassValue = string | number | null | false | undefined | ClassValue[] | {
    [key: string]: boolean | null | undefined;
};
declare function cn(...inputs: ClassValue[]): string;

export { Alert, AlertActions, type AlertActionsProps, AlertClose, type AlertCloseProps, AlertDescription, type AlertDescriptionProps, AlertIcon, type AlertIconProps, type AlertProps, AlertTitle, type AlertTitleProps, type AlertVariants, AppShell, type AppShellClasses, type AppShellProps, Avatar, AvatarList, Button, type ButtonProps, ButtonsSet, type ButtonsSetProps, CardContent, type CardContentProps, type CardContentVariants, Checkbox, type CheckboxProps, CircularProgress, type CircularProgressProps, type ClassValue, ClickAwayListener, type ClickAwayListenerProps, type ClickHandler, type CollapsibleSidebarClasses, CollapsibleSidebarLayout, type CollapsibleSidebarLayoutProps, type CreateNewComponent, type CreateNewComponentProps, Dialog, DialogActions, type DialogActionsProps, DialogBody, type DialogBodyProps, DialogClose, type DialogCloseProps, DialogContent, type DialogContentProps, DialogDescription, type DialogDescriptionProps, DialogFooter, type DialogFooterAlignment, type DialogFooterProps, DialogHeader, type DialogHeaderProps, type DialogProps, type DialogSize, DialogTitle, type DialogTitleProps, DialogTrigger, type DialogTriggerProps, type DialogVariants, Drawer$1 as Drawer, DrawerBody, type DrawerBodyProps, DrawerClose, type DrawerCloseProps, DrawerContent, type DrawerContentProps, DrawerDescription, type DrawerDescriptionProps, DrawerFooter, type DrawerFooterAlignment, type DrawerFooterProps, DrawerHeader, type DrawerHeaderProps, type DrawerProps$1 as DrawerProps, type DrawerSide, type DrawerSize, DrawerTitle, type DrawerTitleProps, DrawerTrigger, type DrawerTriggerProps, type DrawerVariants, DropdownMenu, type DropdownMenuAlign, DropdownMenuContent, type DropdownMenuContentProps, DropdownMenuGroup, type DropdownMenuGroupProps, DropdownMenuItem, type DropdownMenuItemColorVariant, type DropdownMenuItemProps, DropdownMenuLabel, type DropdownMenuLabelProps, type DropdownMenuProps, DropdownMenuSeparator, type DropdownMenuSeparatorProps, type DropdownMenuSide, DropdownMenuTrigger, type DropdownMenuTriggerProps, type DropdownMenuVariants, type FixedSidebarClasses, FixedSidebarLayout, type FixedSidebarLayoutProps, HorizontalSpacer, type IconProps, type LabelValue, type ListItemRenderer, MOBILE_BREAKPOINT_PX, MobileDrawerShell, type MobileDrawerShellClasses, type MobileDrawerShellProps, NavigationBarHeader$1 as NavigationBarHeader, NavigationBarItem$1 as NavigationBarItem, type NavigationBarItemClasses$1 as NavigationBarItemClasses, type NavigationBarItemProps$1 as NavigationBarItemProps, type NavigationBarItemWithDropDownProps, NavigationBarItemWithDropdown, Popover, type PopoverAlign, PopoverArrow, type PopoverArrowProps, PopoverClose, type PopoverCloseProps, PopoverContent, type PopoverContentProps, type PopoverProps, type PopoverSide, PopoverTrigger, type PopoverTriggerProps, type PopoverVariants, type Router, type SearchListItem, SearchListLocal, SearchListLocalPopup, type SearchListLocalPopupProps, type SearchListLocalProps, SearchListNetwork, type SearchListNetworkProps, SearchableOptionsList, type SearchableOptionsListProps, Select$1 as Select, type SelectBaseProps, type SelectMultipleProps, type SelectOption$1 as SelectOption, type SelectProps$1 as SelectProps, type SelectSingleProps, type SelectVariants, type SvgExternalIconProps, SvgIcon, type SvgIconProps, type SvgSupportedIconProps, Switch, SwitchButton, type SwitchConfig, type SwitchProps, TabButton$1 as TabButton, type TabButtonBaseProps, type TabButtonProps$1 as TabButtonProps, type TabLinkButtonProps, Tag$1 as Tag, TextInput, type TextInputProps, Toast, ToastAction, type ToastActionProps, ToastClose, type ToastCloseProps, ToastDescription, type ToastDescriptionProps, type ToastProps, ToastProvider, type ToastProviderProps, ToastTitle, type ToastTitleProps, type ToastVariants, ToastViewport, type ToastViewportPosition, type ToastViewportProps, Toggle, Tooltip, type TooltipProps, Typography, type TypographyElements, type TypographyProps, type TypographyVariants, VerticalSpacer, type VerticalSpacerSize, cn, createRendererWithNavigationBarItem, useClickAway, useIsMobile, useMediaQuery, index_d as v2 };
