import React from "react";

type IconProps = React.SVGProps<SVGSVGElement> & { size?: number | string };

function Icon({ size = 24, className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8 12h8M12 8v8" />
    </svg>
  );
}

function makeIcon(paths: React.ReactNode) {
  return function MoriiIcon({ size = 24, className, ...props }: IconProps) {
    return <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths}</svg>;
  };
}

export const X = makeIcon(<><path d="m6 6 12 12M18 6 6 18" /></>);
export const ArrowRight = makeIcon(<><path d="M5 12h14M14 7l5 5-5 5" /></>);
export const ArrowDown = makeIcon(<><path d="M12 5v14M7 14l5 5 5-5" /></>);
export const ArrowUp = makeIcon(<><path d="M12 19V5M7 10l5-5 5 5" /></>);
export const ArrowUpRight = makeIcon(<><path d="M7 17 17 7M8 7h9v9" /></>);
export const ChevronRight = makeIcon(<path d="m9 18 6-6-6-6" />);
export const Check = makeIcon(<path d="m5 12 4 4L19 6" />);
export const CheckCircle = makeIcon(<><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></>);
export const CheckCircle2 = CheckCircle;
export const Play = makeIcon(<path d="m9 7 8 5-8 5Z" />);
export const Pause = makeIcon(<><path d="M9 7v10M15 7v10" /></>);
export const Sparkles = makeIcon(<><path d="m12 3 1.4 4.1L17.5 9l-4.1 1.4L12 15l-1.4-4.6L6.5 9l4.1-1.9Z"/><path d="m18 15 .7 2.2L21 18l-2.3.8L18 21l-.8-2.2L15 18l2.2-.8Z"/></>);
export const Heart = makeIcon(<path d="M20 9c0 5-8 10-8 10S4 14 4 9a4 4 0 0 1 7-2 4 4 0 0 1 9 2Z" />);
export const Music = makeIcon(<><path d="M9 18V6l10-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/></>);
export const Volume2 = makeIcon(<><path d="M5 10v4h3l4 3V7l-4 3Z"/><path d="M16 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/></>);
export const Camera = makeIcon(<><rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="12" cy="13" r="4"/><path d="m8 6 1-2h6l1 2"/></>);
export const Mail = makeIcon(<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>);
export const FileText = makeIcon(<><path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></>);
export const Copy = makeIcon(<><rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></>);
export const ExternalLink = ArrowUpRight;
export const Calendar = makeIcon(<><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/></>);
export const Clock = makeIcon(<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>);
export const MapPin = makeIcon(<><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>);
export const Globe = makeIcon(<><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></>);
export const Activity = makeIcon(<path d="M3 12h4l2-6 4 12 2-6h6" />);
export const TrendingUp = makeIcon(<><path d="m4 17 6-6 4 4 6-8"/><path d="M15 7h5v5"/></>);
export const Briefcase = makeIcon(<><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12h18"/></>);
export const Landmark = makeIcon(<><path d="m3 9 9-5 9 5M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/></>);
export const Building2 = makeIcon(<><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M10 21v-5h4v5"/></>);
export const Compass = makeIcon(<><circle cx="12" cy="12" r="9"/><path d="m15 9-2 4-4 2 2-4Z"/></>);
export const Zap = makeIcon(<path d="m13 2-8 12h7l-1 8 8-12h-7Z" />);
export const Dog = makeIcon(<><path d="M7 9 4 5v7a8 8 0 0 0 16 0V5l-3 4"/><circle cx="9" cy="12" r="1" fill="currentColor"/><circle cx="15" cy="12" r="1" fill="currentColor"/><path d="M10 16h4"/></>);
export const Upload = makeIcon(<><path d="M12 16V4M7 9l5-5 5 5M4 20h16"/></>);
export const HelpCircle = makeIcon(<><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.7 2.7 0 1 1 4.1 2.3c-1 .6-1.6 1.1-1.6 2.2M12 17h.01"/></>);
export const Award = makeIcon(<><circle cx="12" cy="9" r="6"/><path d="m8 14-1 7 5-3 5 3-1-7"/></>);
export const PieChart = Icon;
export const Layers = Icon;
export const ShieldCheck = CheckCircle;
