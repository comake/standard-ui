import React, { useCallback, useMemo } from 'react';
import { twMerge } from 'tailwind-merge';
import Button, { ButtonProps } from '../../Button';
import VerticalSpacer, { VerticalSpacerSize } from '../../VerticalSpacer';
import HorizontalSpacer from '../../HorizontalSpacer';
import NavigationBarHeader from '../../NavigationBarHeader';
import TextInput from '../../TextInput';
import { TextInputBaseProps } from '../../TextInput/TextInputBase';
import { useIsMobile } from '../../../hooks/useMediaQuery';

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

const HEADER_CONTAINER_DEFAULT_CLASS = 'w-full flex';
const SEARCH_CONTAINER_DEFAULT_CLASS = 'flex flex-1';
const ROOT_CONTAINER_DEFAULT_CLASS = 'flex flex-col';

const variantClassesMapping: Record<
  OverlaySearchHeaderVariants,
  Record<string, string>
> = {
  large: {
    root: ROOT_CONTAINER_DEFAULT_CLASS,
    searchContainer: SEARCH_CONTAINER_DEFAULT_CLASS,
    headerContainer: HEADER_CONTAINER_DEFAULT_CLASS,
  },
  largeNavigation: {
    root: ROOT_CONTAINER_DEFAULT_CLASS,
    searchContainer: SEARCH_CONTAINER_DEFAULT_CLASS,
    headerContainer: HEADER_CONTAINER_DEFAULT_CLASS,
  },
  small: {
    root: [ROOT_CONTAINER_DEFAULT_CLASS, 'gap-2'].join(' '),
    searchContainer: SEARCH_CONTAINER_DEFAULT_CLASS,
    headerContainer: HEADER_CONTAINER_DEFAULT_CLASS,
  },
};
type SpacersUsed =
  | 'preHeader'
  | 'headerRight'
  | 'preSearchContainer'
  | 'postSearchContainer'
  | 'searchContainerLeft'
  | 'searchContainerRight'
  | 'searchContainerMiddle';

const variantSpacerMapping: Record<
  OverlaySearchHeaderVariants,
  Partial<Record<SpacersUsed, VerticalSpacerSize>>
> = {
  small: {
    preHeader: 'xxxs',
    preSearchContainer: 'xs',
    postSearchContainer: 'm',
    searchContainerLeft: 'xs',
    searchContainerRight: 'xs',
    headerRight: 'xs',
  },
  large: {
    preHeader: 'xs',
    preSearchContainer: 'm',
    postSearchContainer: 'm',
    searchContainerLeft: 'l',
    searchContainerRight: 'l',
    headerRight: 'l',
  },
  largeNavigation: {
    preHeader: 'xxxs',
    preSearchContainer: 'l',
    postSearchContainer: 'l',
    searchContainerLeft: 'm',
    searchContainerRight: 'm',
    headerRight: 'xs',
    searchContainerMiddle: 'xxxs',
  },
};

function OverlaySearchHeader({
  header,
  onClose,
  leftButtonsConfig,
  rightButtonsConfig,
  variant = 'small',
  onSearchValueChange,
  searchValue,
  inputProps,
}: OverlaySearchHeaderProps) {
  const isMobile = useIsMobile();
  const classes = useMemo(() => variantClassesMapping[variant], [variant]);

  const spacers = useMemo(() => {
    const spacerSet = variantSpacerMapping[variant];
    return {
      preHeader: spacerSet.preHeader ? (
        <VerticalSpacer size={spacerSet.preHeader} />
      ) : undefined,
      preSearchContainer: spacerSet.preSearchContainer ? (
        <VerticalSpacer size={spacerSet.preSearchContainer} />
      ) : undefined,
      searchContainerLeft: spacerSet.searchContainerLeft ? (
        <HorizontalSpacer size={spacerSet.searchContainerLeft} />
      ) : undefined,
      searchContainerRight: spacerSet.searchContainerRight ? (
        <HorizontalSpacer size={spacerSet.searchContainerRight} />
      ) : undefined,
      postSearchContainer: spacerSet.postSearchContainer ? (
        <VerticalSpacer size={spacerSet.postSearchContainer} />
      ) : undefined,
      headerRight: spacerSet.headerRight ? (
        <HorizontalSpacer size={spacerSet.headerRight} />
      ) : undefined,
      searchContainerMiddle: spacerSet.searchContainerMiddle ? (
        <HorizontalSpacer size={spacerSet.searchContainerMiddle} />
      ) : undefined,
      headerMiddle: <HorizontalSpacer size={'xxxxs'} isFlexChild />,
    };
  }, [variant]);

  const clearSearchValue = useCallback(() => {
    onSearchValueChange('');
  }, [onSearchValueChange]);

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onSearchValueChange(e.target.value);
    },
    [onSearchValueChange]
  );

  return (
    <div className={classes.root}>
      {spacers.preHeader}
      <div className={twMerge(classes.headerContainer, isMobile && "px-3")}>
        <NavigationBarHeader
          className="w-full flex-1"
          contentLeft={header}
          spacing={variant === 'small' ? 0 : 1}
          variant="primary"
          contentRight={!!onClose && <Button startIcon={'close'} onClick={onClose} />}
        />
        {!isMobile && spacers.headerRight}
      </div>
      {spacers.preSearchContainer}
      <div className={twMerge("flex", isMobile && "px-3")}>
        {!isMobile && spacers.searchContainerLeft}
        <div className={twMerge(classes.searchContainer, isMobile && "gap-2")}>
          <div className={twMerge("flex gap-2 [&:empty]:hidden", isMobile ? "px-0" : "px-2")}>
            {leftButtonsConfig?.map(({ children, ...config }, index) => (
              <Button {...config} key={index} className={twMerge(isMobile && "!p-2", config.className)}>
                {children}
              </Button>
            ))}
          </div>
          {!isMobile && spacers.searchContainerMiddle}
          <TextInput
            onChange={handleSearchChange}
            className="w-full flex-1 bg-gray-50"
            endIcon={searchValue ? 'close' : 'search'}
            inputProps={inputProps}
            onIconClick={searchValue ? clearSearchValue : undefined}
            value={searchValue}
          />
          <div className={twMerge("flex gap-2 [&:empty]:hidden", isMobile ? "px-0" : "pl-2")}>
            {rightButtonsConfig?.map(({ children, ...config }, index) => (
              <Button {...config} key={index} className={twMerge(isMobile && "!p-2", config.className)}>
                {children}
              </Button>
            ))}
          </div>
        </div>
        {!isMobile && spacers.searchContainerRight}
      </div>
      {spacers.postSearchContainer}
    </div>
  );
}

export default OverlaySearchHeader;
