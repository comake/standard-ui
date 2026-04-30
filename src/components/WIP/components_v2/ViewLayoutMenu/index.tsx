import { renderIcon } from '@/lib/adhoc-utils/icon-renderer';
import React from 'react';
import { twJoin } from 'tailwind-merge';
import { LayoutOptionConfig, ViewLayoutType } from './constants';
// import Dialog from '@/features/atomicComponents/Dialog';
// import LayoutCardMapping from './LayoutCardMapping';

interface ViewLayoutMenuProps {
  selectedLayout: ViewLayoutType;
  layoutConfig: any;
  showLayoutOptionFor?: ViewLayoutType[];
  onChange: (layout: ViewLayoutType, layoutConfig: any) => void;
}

export function mergeWithDefaults(layout: ViewLayoutType, config: any) {
  const defaultConfig = LayoutOptionConfig[layout].menu.reduce<any>((acc, option) => {
    acc[option.id] = option.defaultValue;
    return acc;
  }, {});
  return {
    ...defaultConfig,
    ...config,
  };
}

function ViewLayoutMenu(props: ViewLayoutMenuProps) {
  const {
    selectedLayout,
    onChange,
    layoutConfig,
    showLayoutOptionFor = [
      ViewLayoutType.Card,
      ViewLayoutType.List,
      ViewLayoutType.Table,
    ],
  } = props;
  const layoutOption = LayoutOptionConfig[selectedLayout];
  const data = mergeWithDefaults(selectedLayout, layoutConfig);

  const onConfigChange = (config: any) => {
    onChange(selectedLayout, config);
  };

  const onTypeChange = (type: ViewLayoutType) => {
    onChange(type, mergeWithDefaults(type, {}));
  };

  const renderMenuItem = (option: any) => {
    switch (option.type) {
      case 'select':
        return (
          <select
            className="cursor-pointer"
            value={data[option.id]}
            onChange={(e) => onConfigChange({ ...data, [option.id]: e.target.value })}
          >
            {option.options.map((o: any) => (
              <option className="text-right" key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        );
      case 'toggle':
        return (
          <input
            type="checkbox"
            className="w-4 h-4 cursor-pointer"
            checked={data[option.id]}
            onChange={(e) => onConfigChange({ ...data, [option.id]: e.target.checked })}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <div className="p-system-vertical-spacing-m">
        <div className="flex items-center justify-between gap-4">
          {showLayoutOptionFor.map((layoutType) => {
            const layoutOption = LayoutOptionConfig[layoutType];
            return (
              <div
                key={layoutType}
                onClick={() => onTypeChange(layoutType)}
                role="button"
                className={twJoin(
                  'flex flex-col gap-2 flex-1 border-2 rounded-core-border-radius-75 items-center justify-center p-system-vertical-spacing-s',
                  selectedLayout === layoutType
                    ? 'border-brand-primary-400 text-brand-primary-400'
                    : 'border-text-base-base-700 text-text-base-base-700'
                )}
              >
                <div>{renderIcon(layoutOption.icon)}</div>
                <div>{layoutOption.label}</div>
              </div>
            );
          })}
        </div>
        <div className="flex flex-col gap-4 mt-8">
          {layoutOption.menu.map((option, i) => {
            return (
              <div key={i} className="flex gap-2 justify-between">
                <div>{option.label}</div>
                <div>{renderMenuItem(option)}</div>
              </div>
            );
          })}
        </div>
      </div>
      {/* <Dialog open className="z-40">
        <LayoutCardMapping
          query={{
            filters: [],
            sorts: [],
            type: 'https://skl.ai/n/ArticleRecommendation',
          }}
        />
      </Dialog> */}
    </>
  );
}

export default ViewLayoutMenu;
