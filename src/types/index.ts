/**
 * Типы данных профиля
 */

export interface GroupTag {
  code: string;
  course: string;
  track: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface ProfileData {
  fullName: string;
  nick?: string;
  avatarUrl?: string;
  social?: SocialLink;
  groups: GroupTag[];
}
