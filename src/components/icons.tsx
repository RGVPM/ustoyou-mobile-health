import type { SVGProps } from "react";

/**
 * Original hairline line-icons. Stroke = currentColor so they inherit
 * text color (deep-spruce on light, on-dark on spruce). 24×24 grid.
 */

type IconProps = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      width={24}
      height={24}
      {...props}
    >
      {children}
    </svg>
  );
}

/* --- Service icons --- */

export function HouseIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 11.5 12 5l8 6.5" />
      <path d="M5.5 10.5V19h13v-8.5" />
      <path d="M10 19v-4.5h4V19" />
    </Base>
  );
}

export function LeafIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M5 19c0-7 5-12 14-13 1 9-4 14-11 14-2 0-3-1-3-1Z" />
      <path d="M9 15c2.5-2.5 5-4 8-5" />
    </Base>
  );
}

export function DropIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 3.5c3 4 5.5 6.8 5.5 10a5.5 5.5 0 0 1-11 0c0-3.2 2.5-6 5.5-10Z" />
      <path d="M9.5 13.5a2.5 2.5 0 0 0 2.5 2.5" />
    </Base>
  );
}

export function SyringeIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m4 20 4-4" />
      <path d="m13.5 6.5 4 4" />
      <path d="m9 15-2-2 6-6 2 2-6 6Z" />
      <path d="m12.5 4.5 3 3M16 8l4-4M9 11l1.5 1.5M11 9l1.5 1.5" />
    </Base>
  );
}

export function MoleculeIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="6" cy="7" r="2" />
      <circle cx="18" cy="9" r="2" />
      <circle cx="9" cy="18" r="2" />
      <path d="m7.6 8.5 8.8 0M7.4 8.7 8.6 16M10.7 16.7 16.4 10.6" />
    </Base>
  );
}

export function VeinIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M9 3c0 3-2 4-2 7s2 4 2 7" />
      <path d="M15 3c0 3 2 4 2 7s-2 4-2 7" />
      <path d="M9 8c1.5 1 4.5 1 6 0M9 16c1.5-1 4.5-1 6 0" />
    </Base>
  );
}

export function PediatricIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5" />
      <path d="M9.5 7.5h.01M14.5 7.5h.01" />
    </Base>
  );
}

export const SERVICE_ICONS: Record<string, (props: IconProps) => React.ReactElement> = {
  house: HouseIcon,
  leaf: LeafIcon,
  drop: DropIcon,
  syringe: SyringeIcon,
  molecule: MoleculeIcon,
  vein: VeinIcon,
  pediatric: PediatricIcon,
};

/* --- UI icons --- */

export function ArrowRightIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </Base>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m5 12.5 4.5 4.5L19 7" />
    </Base>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 4.5 4.5L15 16l4 1.5v3a1.5 1.5 0 0 1-1.6 1.5C10.5 21.6 4.4 15.5 4 6.6A1.5 1.5 0 0 1 5.5 5" />
    </Base>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="4" y="5.5" width="16" height="15" rx="2" />
      <path d="M4 9.5h16M8 3.5v4M16 3.5v4" />
    </Base>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.5 2.3 2.5 14.7 0 17M12 3.5c-2.5 2.3-2.5 14.7 0 17" />
    </Base>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="16.7" cy="7.3" r="0.5" fill="currentColor" stroke="none" />
    </Base>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M14.5 8.5h2V5.5h-2.2C12.4 5.5 11 6.9 11 9v2H9v3h2v6.5h3V14h2.3l.5-3H14V9c0-.3.2-.5.5-.5Z" />
    </Base>
  );
}
