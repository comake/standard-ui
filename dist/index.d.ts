import React$1, { PropsWithChildren, FC, ComponentType, HTMLProps, MutableRefObject, ReactNode, RefObject, ElementType, ReactElement, Dispatch, SetStateAction } from 'react';
import * as RxDialog from '@radix-ui/react-dialog';
import { UniqueIdentifier } from '@dnd-kit/core';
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

type DrawerProps = DialogProps;
declare function Drawer(props: DrawerProps): React$1.JSX.Element;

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

type SpacerSize = 'xxxxs' | 'xxxs' | 'xxs' | 'xs' | 's' | 'm' | 'l' | 'xl' | 'xxl' | 'xxxl' | 'xxxxl';

type HorizontalSpacerSize = SpacerSize;
interface HorizontalSpacerProps {
    size: HorizontalSpacerSize;
    isFlexChild?: boolean;
}
declare function HorizontalSpacer({ size, isFlexChild }: HorizontalSpacerProps): React$1.JSX.Element;

type KanbanColumnDef = {
    key: string;
    label: string;
    /** Optional override; defaults to the count of items in the column. */
    count?: number;
    /** Optional rendered into the column header, replacing the default count chip. */
    headerAction?: React$1.ReactNode;
};
type KanbanSwimlaneDef = {
    key: string;
    label?: string;
};
type KanbanMoveTarget = {
    columnKey: string;
    swimlaneKey?: string;
};
interface KanbanBoardProps<TItem> {
    items: TItem[];
    /** Stable id used as the DnD id and react key. */
    getItemId: (item: TItem) => string;
    /** Which column an item belongs in. Return `KANBAN_UNASSIGNED_COLUMN_KEY` for none. */
    getItemColumnKey: (item: TItem) => string;
    /** Optional swimlane partitioning. Omit for a single horizontal strip. */
    getItemSwimlaneKey?: (item: TItem) => string;
    /** Column order + labels. The board does not infer columns. */
    columns: KanbanColumnDef[];
    /** Swimlane order + labels. Required when `getItemSwimlaneKey` is provided. */
    swimlanes?: KanbanSwimlaneDef[];
    renderCard: (item: TItem) => React$1.ReactNode;
    /** Optional dedicated drag-overlay preview. Defaults to `renderCard`. */
    renderDragPreview?: (item: TItem) => React$1.ReactNode;
    /** Pass to enable drag-and-drop. */
    onItemMove?: (itemId: string, target: KanbanMoveTarget, source: KanbanMoveTarget) => void | Promise<void>;
    /** When set, each column header shows a Create affordance. */
    onCreateInColumn?: (target: KanbanMoveTarget) => void;
    /** Tailwind class controlling vertical gap between cards in a column. */
    gapClassName?: string;
    className?: string;
    classes?: {
        column?: string;
        columnHeader?: string;
        swimlaneHeader?: string;
    };
}

declare function KanbanBoard<TItem>(props: KanbanBoardProps<TItem>): React$1.JSX.Element;

interface KanbanColumnProps<TItem> {
    column: KanbanColumnDef;
    swimlaneKey?: string;
    swimlaneLabel?: string;
    items: TItem[];
    getItemId: (item: TItem) => string;
    renderCard: (item: TItem) => React$1.ReactNode;
    isDragEnabled: boolean;
    onCreateInColumn?: (target: {
        columnKey: string;
        swimlaneKey?: string;
    }) => void;
    gapClassName: string;
    usingSwimlanes: boolean;
    className?: string;
    headerClassName?: string;
}
declare function KanbanColumn<TItem>(props: KanbanColumnProps<TItem>): React$1.JSX.Element;

type KanbanDraggableCardProps = {
    id: string;
    columnKey: string;
    swimlaneKey?: string;
    children: React$1.ReactNode;
};
declare const KanbanDraggableCard: (props: KanbanDraggableCardProps) => React$1.JSX.Element;

type KanbanDroppableColumnBodyProps = {
    columnKey: string;
    swimlaneKey?: string;
    isDragEnabled: boolean;
    children: React$1.ReactNode;
};
declare const KanbanDroppableColumnBody: (props: KanbanDroppableColumnBodyProps) => React$1.JSX.Element;

declare const DROP_ID_PREFIX = "kanban-col:";
type KanbanDropPayload = {
    columnKey: string;
    swimlaneKey?: string;
};
declare const buildDropId: (columnKey: string, swimlaneKey?: string) => string;
declare const parseDropId: (id: UniqueIdentifier) => KanbanDropPayload | null;

/** Column key used when an item's column-by property has no value. */
declare const KANBAN_UNASSIGNED_COLUMN_KEY = "__kanban_unassigned__";
/** Sentinel value indicating no swimlane grouping (single horizontal strip). */
declare const KANBAN_SWIMLANE_GROUP_NONE = "";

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

type SpacingVariants = 0 | 1 | 2;

type NavigationBarVariants$1 = 'primary' | 'secondary';
interface NavigationBarHeaderProps {
    contentLeft: string | ReactNode;
    contentRight?: string | ReactNode;
    variant?: NavigationBarVariants$1;
    leftIcon?: SvgSupportedIconProps['icon'];
    rightIcon?: SvgSupportedIconProps['icon'];
    className?: string;
    spacing?: SpacingVariants;
    onClick?: () => void;
}
declare function NavigationBarHeader({ contentLeft, contentRight, leftIcon, rightIcon, variant, className: cn, spacing, onClick, }: NavigationBarHeaderProps): React$1.JSX.Element;

type NavigationBarVariants = 'primary' | 'secondary';
interface NavigationBarItemClasses {
    root?: string;
    startIcon?: string;
    endIcon?: string;
}
/**
 * NavigationBarItem component for creating navigation items with icons, text, and interactive states.
 * Can render as either a list item or a link element.
 */
interface NavigationBarItemProps {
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
    classes?: NavigationBarItemClasses;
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
declare const NavigationBarItem: React$1.ForwardRefExoticComponent<NavigationBarItemProps & React$1.RefAttributes<HTMLAnchorElement | HTMLLIElement>>;

interface NavigationBarItemWithDropDownProps extends NavigationBarItemProps {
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

interface SelectOption<Value extends string | number> {
    label: string;
    iconUrl?: string;
    value: Value;
}
type SelectVariants = "primary" | "secondary";
interface SelectBaseProps<Value extends string> {
    options: SelectOption<Value>[];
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
type SelectProps<Value extends string> = SelectSingleProps<Value> | SelectMultipleProps<Value>;
declare function Select<Value extends string>({ options, ariaLabel, value, onChange, multiple, fullWidth, variant, classes, disabled, icon, showIconInOptions, className, }: SelectProps<Value>): React$1.JSX.Element;

type MultiSelectVariant = 'primary' | 'secondary';
interface MultiSelectOption<TValue extends string = string> {
    value: TValue;
    label: ReactNode;
    iconUrl?: string;
    icon?: ReactNode;
    disabled?: boolean;
}
interface MultiSelectClasses {
    root?: string;
    trigger?: string;
    popover?: string;
    option?: string;
}

interface MultiSelectProps<TValue extends string = string> {
    options: MultiSelectOption<TValue>[];
    value?: TValue[];
    onChange?: (value: TValue[]) => void;
    placeholder?: string;
    disabled?: boolean;
    fullWidth?: boolean;
    variant?: MultiSelectVariant;
    ariaLabel?: string;
    classes?: MultiSelectClasses;
    className?: string;
    triggerIcon?: ReactNode;
    arrowIcon?: ReactNode;
    renderTriggerLabel?: (selected: MultiSelectOption<TValue>[]) => ReactNode;
    renderOption?: (option: MultiSelectOption<TValue>, isActive: boolean) => ReactNode;
}
declare function MultiSelect<TValue extends string = string>({ options, value, onChange, placeholder, disabled, fullWidth, variant, ariaLabel, classes, className, triggerIcon, arrowIcon, renderTriggerLabel, renderOption, }: MultiSelectProps<TValue>): React$1.JSX.Element;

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
interface TabButtonProps<T = string> extends TabButtonBaseProps {
    value: T;
    onClick: (id: T) => void | Promise<void>;
}
declare function TabButton<T>({ label, isActive, size, variant, icon, className: cn, router, LinkComponent: Link, ...differentiatorProps }: TabButtonProps<T> | TabLinkButtonProps): React$1.JSX.Element;

interface TagProps {
    variant: string;
    label: string;
    icon?: SvgSupportedIconProps['icon'];
}
declare function Tag({ label, variant, icon }: TagProps): React$1.JSX.Element;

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

type VerticalSpacerSize = SpacerSize;
interface VerticalSpacerProps {
    size: VerticalSpacerSize;
    isFlexChild?: boolean;
}
declare function VerticalSpacer({ size, isFlexChild }: VerticalSpacerProps): React$1.JSX.Element;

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

interface NavigationBarProps {
    header?: ReactNode;
    footer?: ReactNode;
    children: ReactNode;
    className?: string;
    /** Render as <ul> by default; set to false to render as a <div> for non-list contexts. */
    asList?: boolean;
}
declare function NavigationBar({ header, footer, children, className, asList, }: NavigationBarProps): React$1.JSX.Element;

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
    options: SelectOption<string | number>[];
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

type TabVariant = 'primary' | 'secondary';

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

interface AccordionProps {
    className?: string;
    description: React$1.ReactElement;
    summary: React$1.ReactElement;
    isOpen?: boolean;
    onStateChange?: (open: boolean) => void | Promise<void>;
}
declare const Accordion: FC<AccordionProps>;

interface CenteredCircularProgressProps {
    variant?: 'primary' | 'secondary' | 'dark' | 'light';
    centered?: boolean;
}
declare const CenteredCircularProgress: FC<CenteredCircularProgressProps>;

interface EntityImageGalleryProps {
    images: string[];
    className?: string;
    onImageClick?: (index: number) => void;
}
declare const EntityImageGallery: FC<EntityImageGalleryProps>;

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

interface NativeCarouselProps<T = unknown> {
    items: T[];
    renderItem: (item: T, index: number) => React$1.ReactNode;
    rootClassName?: string;
    itemClassName?: string | ((item: T) => string);
    arrowButtonClassName?: string;
    snap?: boolean;
}
declare function NativeCarousel<T>(props: NativeCarouselProps<T>): React$1.JSX.Element;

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

declare const MOBILE_BREAKPOINT_PX = 768;
declare function useMediaQuery(query: string): boolean;
declare function useIsMobile(breakpointPx?: number): boolean;

declare function useClickAway<T extends HTMLElement>(ref: RefObject<T>, handler: (event: MouseEvent | TouchEvent) => void, active?: boolean): void;

type ClassValue = string | number | null | false | undefined | ClassValue[] | {
    [key: string]: boolean | null | undefined;
};
declare function cn(...inputs: ClassValue[]): string;

export { Accordion, type AccordionProps, Alert, AlertActions, type AlertActionsProps, AlertClose, type AlertCloseProps, AlertDescription, type AlertDescriptionProps, AlertIcon, type AlertIconProps, type AlertProps, AlertTitle, type AlertTitleProps, type AlertVariants, AppShell, type AppShellClasses, type AppShellProps, Avatar, AvatarList, Button, type ButtonProps, ButtonsSet, type ButtonsSetProps, CardContent, type CardContentProps, type CardContentVariants, CenteredCircularProgress, type CenteredCircularProgressProps, Checkbox, type CheckboxProps, CircularProgress, type CircularProgressProps, type ClassValue, ClickAwayListener, type ClickAwayListenerProps, type ClickHandler, type CollapsibleSidebarClasses, CollapsibleSidebarLayout, type CollapsibleSidebarLayoutProps, type CreateNewComponent, type CreateNewComponentProps, DROP_ID_PREFIX, DataTable, type DataTableCellHeight, type DataTableClasses, type DataTableColumn, type DataTableProps, Dialog, DialogActions, type DialogActionsProps, DialogBody, type DialogBodyProps, DialogClose, type DialogCloseProps, DialogContent, type DialogContentProps, DialogDescription, type DialogDescriptionProps, DialogFooter, type DialogFooterAlignment, type DialogFooterProps, DialogHeader, type DialogHeaderProps, type DialogProps, type DialogSize, DialogTitle, type DialogTitleProps, DialogTrigger, type DialogTriggerProps, type DialogVariants, DocIcon, type DocIconProps, Drawer, DrawerBody, type DrawerBodyProps, DrawerClose, type DrawerCloseProps, DrawerContent, type DrawerContentProps, DrawerDescription, type DrawerDescriptionProps, DrawerFooter, type DrawerFooterAlignment, type DrawerFooterProps, DrawerHeader, type DrawerHeaderProps, type DrawerProps, type DrawerSide, type DrawerSize, DrawerTitle, type DrawerTitleProps, DrawerTrigger, type DrawerTriggerProps, type DrawerVariants, DropdownMenu, type DropdownMenuAlign, DropdownMenuContent, type DropdownMenuContentProps, DropdownMenuGroup, type DropdownMenuGroupProps, DropdownMenuItem, type DropdownMenuItemColorVariant, type DropdownMenuItemProps, DropdownMenuLabel, type DropdownMenuLabelProps, type DropdownMenuProps, DropdownMenuSeparator, type DropdownMenuSeparatorProps, type DropdownMenuSide, DropdownMenuTrigger, type DropdownMenuTriggerProps, type DropdownMenuVariants, EntityImageGallery, type EntityImageGalleryProps, EventPin, type EventPinProps, FOOTER_HEIGHT, type FixedSidebarClasses, FixedSidebarLayout, type FixedSidebarLayoutProps, type FlattenedList, FlattenedListItem, FolderIcon, type FolderIconProps, Footer, FullScreenOverlayLoader, type FullScreenOverlayLoaderProps, type GridGapSize, GridView, type GridViewProps, HorizontalSpacer, type IImageProps, type IconProps, ImageLoader, KANBAN_SWIMLANE_GROUP_NONE, KANBAN_UNASSIGNED_COLUMN_KEY, KanbanBoard, type KanbanBoardProps, KanbanColumn, type KanbanColumnDef, type KanbanColumnProps, KanbanDraggableCard, type KanbanDraggableCardProps, type KanbanDropPayload, KanbanDroppableColumnBody, type KanbanDroppableColumnBodyProps, type KanbanMoveTarget, type KanbanSwimlaneDef, type LabelValue, type ListItemRenderer, ListPosValues, LoadMoreButton, type LoadMoreButtonProps, LoadingIndicator, type LoadingIndicatorProps, MOBILE_BREAKPOINT_PX, Menu, type MenuItemDescriptor, type MenuOption, type MenuProps, MobileDrawerShell, type MobileDrawerShellClasses, type MobileDrawerShellProps, MultiSelect, type MultiSelectClasses, type MultiSelectOption, type MultiSelectProps, type MultiSelectVariant, NativeCarousel, type NativeCarouselProps, NavigationBar, NavigationBarHeader, NavigationBarItem, type NavigationBarItemClasses, type NavigationBarItemProps, type NavigationBarItemWithDropDownProps, NavigationBarItemWithDropdown, type NavigationBarProps, NoResults, type NoResultsProps, OTPInput as OtpInput, OverlaySearchHeader, type OverlaySearchHeaderProps, PageColumns, PageContentOverflowSection, type PageContentOverflowSectionProps, PageContentSection, type PageContentSectionProps, PlacePin, type PlacePinProps, Popover, type PopoverAlign, PopoverArrow, type PopoverArrowProps, PopoverClose, type PopoverCloseProps, PopoverContent, type PopoverContentProps, type PopoverProps, type PopoverSide, PopoverTrigger, type PopoverTriggerProps, type PopoverVariants, PoweredByComake, type PoweredByComakeProps, RatingBar, type RatingBarProps, RenameView, type RenameViewProps, type Router, SEARCH_SELECT_SEPARATOR, SearchAndSelect, type SearchAndSelectProps, type SearchListItem, SearchListLocal, SearchListLocalPopup, type SearchListLocalPopupProps, type SearchListLocalProps, SearchListNetwork, type SearchListNetworkProps, SearchableOptionsList, type SearchableOptionsListProps, SectionHeader, type SectionHeaderProps, Select, type SelectBaseProps, SelectButton, type SelectButtonProps, type SelectMultipleProps, type SelectOption, type SelectProps, type SelectSingleProps, type SelectVariants, type StatusBarProps, type SuggestionItem, type SuggestionList, SuggestionListItem, type SvgExternalIconProps, SvgIcon, type SvgIconProps, type SvgSupportedIconProps, Switch, SwitchButton, type SwitchConfig, type SwitchProps, TabBar, type TabBarProps, TabButton, type TabButtonBaseProps, type TabButtonProps, TabButtonWithCount, type TabButtonWithCountProps, TabContent, type TabContentProps, type TabDescriptor, type TabLinkButtonProps, Tag, TextInput, type TextInputProps, Toast, ToastAction, type ToastActionProps, ToastClose, type ToastCloseProps, ToastDescription, type ToastDescriptionProps, type ToastProps, ToastProvider, type ToastProviderProps, ToastTitle, type ToastTitleProps, type ToastVariants, ToastViewport, type ToastViewportPosition, type ToastViewportProps, Toggle, Tooltip, type TooltipProps, Typography, type TypographyElements, type TypographyProps, type TypographyVariants, UserAvatar, VerticalSpacer, type VerticalSpacerSize, ViewSwitcher, type ViewSwitcherProps, buildDropId, buildSuggestionListFromSelectOptions, cn, createFlattenedList, createRendererWithNavigationBarItem, filterSortSuggestions, getLabel, getList, isValueInListDeep, isValueInListShallow, parseDropId, useClickAway, useIsMobile, useKeyboardNavigationState, useMediaQuery };
