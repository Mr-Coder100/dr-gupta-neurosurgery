import { cn } from "@/lib/cn";

type IconName =
  | "brain"
  | "spine"
  | "trauma"
  | "tumour"
  | "vessel"
  | "skull"
  | "nerve"
  | "disc";

const paths: Record<IconName, React.ReactNode> = {
  brain: (
    <path d="M12 4.5c-2.2 0-3.5 1.3-4 2.4C7.2 5.6 5.6 6.2 5 8c-.8 2.4.4 3.8 1.2 4.3C5.8 13 5.5 14 6.2 15.4c.8 1.5 2.4 2.1 3.8 2.1h4c1.4 0 3-.6 3.8-2.1.7-1.4.4-2.4 0-3.1.8-.5 2-1.9 1.2-4.3-.6-1.8-2.2-2.4-3-1.1-.5-1.1-1.8-2.4-4-2.4Z" />
  ),
  spine: (
    <>
      <path d="M12 3.5v17" />
      <path d="M9 6h6M8.5 9.5h7M8 13h8M8.5 16.5h7" />
    </>
  ),
  trauma: (
    <>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M12 8.5v4l2.5 1.5" />
    </>
  ),
  tumour: (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="12" cy="12" r="7.5" strokeDasharray="2 2" />
    </>
  ),
  vessel: (
    <path d="M7 19c2-4 2-6 0-10 3 1 5 4 5 8 3-6 3-10 1-14 4 3 5 8 4 13" />
  ),
  skull: (
    <path d="M12 4.5c-3.6 0-6.5 2.6-6.5 6.2 0 2.2 1.1 3.8 2.2 4.8V18h2.1v1.5h4.4V18h2.1v-2.5c1.1-1 2.2-2.6 2.2-4.8 0-3.6-2.9-6.2-6.5-6.2Z" />
  ),
  nerve: (
    <path d="M5 12h3l2-5 3 10 2-5h4" />
  ),
  disc: (
    <>
      <ellipse cx="12" cy="12" rx="7" ry="3.2" />
      <path d="M5 12v4.5c0 1.8 3.1 3.2 7 3.2s7-1.4 7-3.2V12" />
    </>
  ),
};

export function LineIcon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      className={cn("h-7 w-7", className)}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export const expertiseIcons: IconName[] = [
  "brain",
  "spine",
  "trauma",
  "tumour",
  "vessel",
  "skull",
  "nerve",
  "disc",
];
