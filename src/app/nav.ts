import { Home, FolderKey, Briefcase, Award, User, Mail, type LucideIcon } from 'lucide-react';

export interface NavItem {
  icon: LucideIcon;
  label: string;
  id: string;
}

export const menuItems: NavItem[] = [
  { icon: Home, label: 'Home', id: 'home' },
  { icon: FolderKey, label: 'Projects', id: 'projects' },
  { icon: Briefcase, label: 'Skills', id: 'skills' },
  { icon: User, label: 'Experience', id: 'experience' },
  { icon: Award, label: 'Credentials', id: 'credentials' },
  { icon: Mail, label: 'Contact', id: 'contact' },
];

export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}
