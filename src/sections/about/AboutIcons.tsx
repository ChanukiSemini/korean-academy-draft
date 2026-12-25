/** Line icons for the About page that lucide does not provide. Same 24px grid and stroke as lucide. */
type Props = { size?: number; strokeWidth?: number; className?: string };

function Icon({ size = 24, strokeWidth = 1.5, className, children }: Props & { children: React.ReactNode }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function TargetArrowIcon(props: Props) {
  return (
    <Icon {...props}>
      <path d="M19.8 8.6A9.3 9.3 0 1 1 15.4 4.2" />
      <path d="M15.9 11.2A5.2 5.2 0 1 1 12.8 8.1" />
      <path d="M11 13L18.4 5.6" />
      <path d="M18.4 5.6V2.9L20.8 1V3.2H23L21.1 5.6Z" />
      <circle cx="11" cy="13" r="1.4" />
    </Icon>
  );
}

export function PassportIcon(props: Props) {
  return (
    <Icon {...props}>
      <rect x="4.5" y="2" width="15" height="20" rx="2" />
      <circle cx="12" cy="10" r="4.2" />
      <ellipse cx="12" cy="10" rx="1.7" ry="4.2" />
      <path d="M7.8 10H16.2" />
      <path d="M9 18H15" />
    </Icon>
  );
}

export function StudentsIcon(props: Props) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="8.6" r="3.4" />
      <path d="M6.2 20.4V19A5.8 5.8 0 0 1 17.8 19V20.4Z" />
      <path d="M7 4.9A2.9 2.9 0 1 0 6 10.4" />
      <path d="M17 4.9A2.9 2.9 0 1 1 18 10.4" />
      <path d="M3.6 17.8H1.4V16.6A4.6 4.6 0 0 1 5 12.2" />
      <path d="M20.4 17.8H22.6V16.6A4.6 4.6 0 0 0 19 12.2" />
    </Icon>
  );
}
