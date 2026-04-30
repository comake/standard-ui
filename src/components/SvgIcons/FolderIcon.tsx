import React, { FC } from 'react';

export interface FolderIconProps {
  className?: string
}

const FolderIcon: FC<FolderIconProps> = (props) => {

  return (
    <svg className={props.className} width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10.3691 13.9004H34.2412C34.8917 13.9004 35.4968 14.1071 35.9473 14.4482L46.0469 24.3799L46.4111 24.7383H90.8799C91.756 24.7383 92.1902 24.936 92.3955 25.1143C92.5681 25.2641 92.75 25.5487 92.75 26.1982V82.5566C92.75 83.2329 92.547 83.9164 92.2012 84.3965C91.8786 84.8441 91.4539 85.1005 90.8799 85.1006H10.3691C9.71066 85.1006 8.89816 84.7642 8.22852 84.1826C7.53893 83.5837 7.25 82.95 7.25 82.5566V15.3604C7.25 15.0917 7.39804 14.7599 8.00586 14.4297C8.61639 14.0981 9.49286 13.9004 10.3691 13.9004Z" fill="#C1DCFD" stroke="#3E88DE" strokeWidth="2.5" />
    </svg>

  )
}


export default FolderIcon;