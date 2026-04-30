'use client';

import { renderIcon } from '@/lib/adhoc-utils/icon-renderer';
import React, { useEffect } from 'react';

const NW_ACTIVITY_STATUS = 'network-activity-status';

function NetworkActivityStatus() {
  useEffect(() => {
    return () => {
      const el = document.getElementById(NW_ACTIVITY_STATUS);
      if (el && el.parentNode) {
        el.remove();
      }
    };
  }, []);

  return (
    <div
      id={NW_ACTIVITY_STATUS}
      className="animate-pulse fixed bottom-8 right-8 p-2 bg-white rounded-lg shadow-lg hidden z-50 safe-area-bottom safe-area-right"
      style={{ bottom: 'calc(2rem + var(--safe-area-inset-bottom))', right: 'calc(2rem + var(--safe-area-inset-right))' }}
    >
      {renderIcon('cloud')}
    </div>
  );
}

export function showNetworkActivityStatus() {
  const el = document.getElementById(NW_ACTIVITY_STATUS);
  if (el) {
    el.classList.remove('hidden');
  }
}

export function hideNetworkActivityStatus() {
  setTimeout(() => {
    const el = document.getElementById(NW_ACTIVITY_STATUS);
    if (el) {
      el.classList.add('hidden');
    }
  }, 200);
}

export default NetworkActivityStatus;
