import { FC } from 'react';
interface UserAvatarProps {
    username: string;
    size?: 'sm' | 'md' | 'lg';
}
declare const UserAvatar: FC<UserAvatarProps>;
export default UserAvatar;
