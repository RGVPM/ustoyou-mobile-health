import {
  Stethoscope,
  Droplet,
  Activity,
  Wand2,
  ClipboardList,
  Heart,
  Receipt,
  House,
  Wallet,
  type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  stethoscope: Stethoscope,
  droplet: Droplet,
  activity: Activity,
  wand: Wand2,
  clipboard: ClipboardList,
  heart: Heart,
  receipt: Receipt,
  home: House,
  wallet: Wallet,
};

export function Icon({
  name,
  className,
  strokeWidth = 1.6,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = MAP[name] ?? Stethoscope;
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden />;
}
