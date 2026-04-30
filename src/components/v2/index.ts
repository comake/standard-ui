// Composite / opinionated v2 components.
// All v2 components are presentational; they receive data and callbacks via props.

// Folders with their own barrels.
export * from './NavigationBar';
export * from './TabBar';
export * from './Menu';
export * from './Select';
export * from './DataView';
export * from './GridView';
export * from './SearchAndSelect';

// Single-file components.
export { default as CenteredCircularProgress } from './CenteredCircularProgress';
export type { CenteredCircularProgressProps } from './CenteredCircularProgress';

export { default as Footer, FOOTER_HEIGHT } from './Footer';

export { default as FullScreenOverlayLoader } from './FullScreenOverlayLoader';
export type { FullScreenOverlayLoaderProps } from './FullScreenOverlayLoader';

export { default as ImageLoader } from './ImageLoader';
export type { IImageProps } from './ImageLoader';

export { default as LoadMoreButton } from './LoadMoreButton';
export type { LoadMoreButtonProps } from './LoadMoreButton';

export { default as LoadingIndicator } from './LoadingIndicator';
export type { LoadingIndicatorProps } from './LoadingIndicator';

export { default as NoResults } from './NoResults';
export type { NoResultsProps } from './NoResults';

export { default as OtpInput } from './OtpInput';

export { default as PageColumns } from './PageColumns';

export { default as PageContentSection } from './PageContentSection';
export type { PageContentSectionProps } from './PageContentSection';

export { default as PageContentOverflowSection } from './PageContentOverflowSection';
export type { PageContentOverflowSectionProps } from './PageContentOverflowSection';

export { default as PoweredByComake } from './PoweredByComake';
export type { PoweredByComakeProps } from './PoweredByComake';

export { default as RatingBar } from './RatingBar';
export type { RatingBarProps, StatusBarProps } from './RatingBar';

export { default as RenameView } from './RenameView';
export type { RenameViewProps } from './RenameView';

export { SectionHeader } from './SectionHeader';
export type { SectionHeaderProps } from './SectionHeader';

export { default as TabButtonWithCount } from './TabButtonWitCount';
export type { TabButtonWithCountProps } from './TabButtonWitCount';

export { default as Tag } from './Tag';
export type { TagProps } from './Tag';

export { default as UserAvatar } from './UserAvatar';

export { default as ViewSwitcher } from './ViewSwitcher';
export type { ViewSwitcherProps } from './ViewSwitcher';

// Composite components in folders.
export { default as Accordion } from './Accordion';
export type { AccordionProps } from './Accordion';

export { default as Drawer } from './Drawer';
export type { DrawerProps } from './Drawer';

export { default as EntityImageGallery } from './EntityImageGallery';
export type { EntityImageGalleryProps } from './EntityImageGallery';

export { default as NativeCarousel } from './NativeCarousel';
export type { NativeCarouselProps } from './NativeCarousel';

// Decorative SVG icons.
export { default as DocIcon } from './SvgIcons/DocIcon';
export type { DocIconProps } from './SvgIcons/DocIcon';
export { default as FolderIcon } from './SvgIcons/FolderIcon';
export type { FolderIconProps } from './SvgIcons/FolderIcon';
export { default as EventPin } from './SvgIcons/EventPin';
export type { EventPinProps } from './SvgIcons/EventPin';
export { default as PlacePin } from './SvgIcons/PlacePin';
export type { PlacePinProps } from './SvgIcons/PlacePin';
