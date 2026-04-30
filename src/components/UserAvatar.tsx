import React, { FC } from 'react';

interface UserAvatarProps {
  username: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'w-6 h-6',
  md: 'w-8 h-8',
  lg: 'w-10 h-10',
};

const avatarColors = [
  'bg-blue-600',
  'bg-green-600',
  'bg-purple-600',
  'bg-red-600',
  'bg-yellow-600',
  'bg-pink-600',
  'bg-indigo-600',
  'bg-teal-600',
  'bg-orange-600',
  'bg-cyan-600',
];

const getAvatarColor = (initial: string): string => {
  const index = initial.charCodeAt(0) % avatarColors.length;
  return avatarColors[index];
};

const UserAvatar: FC<UserAvatarProps> = ({ username, size = 'md' }) => {
  const initial = username[0].toUpperCase();
  const colorClass = getAvatarColor(initial);

  return (
    <div className={`${sizeClasses[size]} ${colorClass} rounded-full flex items-center justify-center text-white`}>
      {initial}
    </div>
  );
};

export default UserAvatar; 