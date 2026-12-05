import {
  Mail,
  ShieldCheck,
  FolderOpen,
  Smartphone,
  SlidersHorizontal,
  MonitorSmartphone,
} from 'lucide-react'
import type { TaskCategoryId } from '@/data/guides'

export default function CategoryIcon({
  category,
  className = 'h-6 w-6 shrink-0',
}: {
  category: TaskCategoryId
  className?: string
}) {
  switch (category) {
    case 'gmail-messages':
      return <Mail className={className} aria-hidden />
    case 'passwords-safety':
      return <ShieldCheck className={className} aria-hidden />
    case 'files-photos-drive':
      return <FolderOpen className={className} aria-hidden />
    case 'apps-updates':
      return <Smartphone className={className} aria-hidden />
    case 'settings-storage':
      return <SlidersHorizontal className={className} aria-hidden />
    case 'phone-computer':
      return <MonitorSmartphone className={className} aria-hidden />
  }
}
