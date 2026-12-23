import {
  Briefcase,
  Car,
  FileWarning,
  Gavel,
  Landmark,
  Scale,
  ScrollText,
  ShieldAlert,
} from 'lucide-react';
import { PracticeIconKey } from '../../types/siteContent';

interface PracticeIconProps {
  name: PracticeIconKey;
  className?: string;
}

export const PRACTICE_ICON_OPTIONS: { value: PracticeIconKey; label: string }[] = [
  { value: 'car', label: 'Vehicle / Diminished Value' },
  { value: 'briefcase', label: 'Business / Corporate' },
  { value: 'shield-alert', label: 'Injury / Protection' },
  { value: 'file-warning', label: 'Insurance / Dispute' },
  { value: 'scroll-text', label: 'Wills / Estate' },
  { value: 'scale', label: 'Scales of Justice' },
  { value: 'landmark', label: 'Courthouse / Litigation' },
  { value: 'gavel', label: 'Gavel / Advocacy' },
];

export function PracticeIcon({ name, className = 'h-6 w-6' }: PracticeIconProps) {
  switch (name) {
    case 'car':
      return <Car className={className} />;
    case 'briefcase':
      return <Briefcase className={className} />;
    case 'shield-alert':
      return <ShieldAlert className={className} />;
    case 'file-warning':
      return <FileWarning className={className} />;
    case 'scroll-text':
      return <ScrollText className={className} />;
    case 'scale':
      return <Scale className={className} />;
    case 'landmark':
      return <Landmark className={className} />;
    case 'gavel':
      return <Gavel className={className} />;
    default:
      return <Scale className={className} />;
  }
}
