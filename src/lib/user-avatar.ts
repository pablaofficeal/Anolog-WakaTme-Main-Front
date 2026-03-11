import { User } from '@/types/user';

export const getUserAvatar = (user: User) => {
  if (user?.avatar) {
    return user.avatar;
  }

  return '/avatar-placeholder.svg';
};