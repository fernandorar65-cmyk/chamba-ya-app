import { SymbolView } from 'expo-symbols';

import { typography } from '@/shared/theme';

const icons = {
  brand: { ios: 'wrench.and.screwdriver.fill', android: 'handyman', web: 'handyman' },
  verified: { ios: 'checkmark.seal.fill', android: 'verified', web: 'verified' },
  search: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  work: { ios: 'briefcase.fill', android: 'work', web: 'work' },
  location: { ios: 'location.fill', android: 'location_on', web: 'location_on' },
  expand: { ios: 'chevron.down', android: 'expand_more', web: 'expand_more' },
  plumbing: { ios: 'wrench.fill', android: 'plumbing', web: 'plumbing' },
  bolt: { ios: 'bolt.fill', android: 'bolt', web: 'bolt' },
  cleaning: { ios: 'sparkles', android: 'cleaning_services', web: 'cleaning_services' },
  shipping: { ios: 'shippingbox.fill', android: 'local_shipping', web: 'local_shipping' },
  paint: { ios: 'paintbrush.fill', android: 'format_paint', web: 'format_paint' },
  engineering: { ios: 'person.2.fill', android: 'engineering', web: 'engineering' },
  star: { ios: 'star.fill', android: 'star', web: 'star' },
  chevronRight: { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
  home: { ios: 'house.fill', android: 'home', web: 'home' },
  explore: { ios: 'safari.fill', android: 'explore', web: 'explore' },
  add: { ios: 'plus.circle.fill', android: 'add_circle', web: 'add_circle' },
  chat: { ios: 'bubble.left.fill', android: 'chat_bubble', web: 'chat_bubble' },
  person: { ios: 'person.fill', android: 'person', web: 'person' },
  back: { ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' },
  close: { ios: 'xmark', android: 'close', web: 'close' },
  favorite: { ios: 'heart', android: 'favorite_border', web: 'favorite_border' },
  schedule: { ios: 'clock.fill', android: 'schedule', web: 'schedule' },
  group: { ios: 'person.2.fill', android: 'group', web: 'group' },
  tune: { ios: 'slider.horizontal.3', android: 'tune', web: 'tune' },
  hire: { ios: 'person.fill.viewfinder', android: 'person_search', web: 'person_search' },
  build: { ios: 'hammer.fill', android: 'construction', web: 'construction' },
  settings: { ios: 'gearshape.fill', android: 'settings', web: 'settings' },
  workHistory: { ios: 'list.bullet.clipboard', android: 'work_history', web: 'work_history' },
  photos: { ios: 'photo.on.rectangle', android: 'photo_library', web: 'photo_library' },
  map: { ios: 'map.fill', android: 'map', web: 'map' },
  addPhoto: { ios: 'camera.fill', android: 'add_a_photo', web: 'add_a_photo' },
  camera: { ios: 'camera.fill', android: 'photo_camera', web: 'photo_camera' },
  send: { ios: 'paperplane.fill', android: 'send', web: 'send' },
} as const;

export type AppIconName = keyof typeof icons;

type AppIconProps = {
  name: AppIconName;
  color: string;
  size?: number;
};

export function AppIcon({ name, color, size = typography.titleMd.fontSize }: AppIconProps) {
  return <SymbolView name={icons[name]} tintColor={color} size={size} />;
}
