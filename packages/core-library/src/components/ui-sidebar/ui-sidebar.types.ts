import { IconName } from '../ui-icon/icons';
export interface UISidebarItem {
  label: string;
  icon?: IconName;
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}
