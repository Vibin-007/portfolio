import type { ReactNode } from "react";

interface ToolIconProps {
  name: string;
  size?: number;
  className?: string;
}

function Svg({
  size,
  className,
  children,
  fill = "none",
}: {
  size?: number;
  className?: string;
  children: ReactNode;
  fill?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth={1.55}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/** Monochrome inline SVG marks for tools, languages, and ML concepts in Skills. */
export function ToolIcon({ name, size, className }: ToolIconProps) {
  switch (name) {
    case "Python":
      return (
        <Svg size={size} className={className}>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M11.9 2C8.4 2 8.7 3.5 8.7 3.5V5.2H12v.6H7.4S4 5.5 4 9.1s2.8 3.6 2.8 3.6h1.6v-1.8s-.1-2.8 2.7-2.8h3.7s2.2.1 2.2-2.1V3.9S17.4 2 11.9 2Zm-1.7 1.15a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z"
            fill="currentColor"
            stroke="none"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12.1 22c3.5 0 3.2-1.5 3.2-1.5v-1.7H12v-.6h4.6s3.4.3 3.4-3.3-2.8-3.6-2.8-3.6h-1.6v1.8s.1 2.8-2.7 2.8H9.2S7 15.8 7 18v2.1S6.6 22 12.1 22Zm1.7-1.15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z"
            fill="currentColor"
            stroke="none"
          />
        </Svg>
      );

    case "Java":
      return (
        <Svg size={size} className={className}>
          <path d="M5 12h10v4a5 5 0 0 1-10 0v-4Z" />
          <path d="M15 13h2a2 2 0 0 1 0 4h-2" />
          <path d="M4 20h14" />
          <path d="M8.5 8.5c0-1.5 1.5-2 1.5-3.5" />
          <path d="M12 8.5c0-1.5 1.5-2 1.5-3.5" />
        </Svg>
      );

    case "Django":
      return (
        <Svg size={size} className={className}>
          <path d="M10.5 4v12.5" strokeWidth={2.2} />
          <path d="M10.5 10.5H7.2a2.7 2.7 0 0 0 0 5.4h3.3" strokeWidth={2.2} />
          <path d="M16 9v7.5a3.5 3.5 0 0 1-3.5 3.5" strokeWidth={2.2} />
          <circle cx="16" cy="5.2" r="1.2" fill="currentColor" stroke="none" />
        </Svg>
      );

    case "Flask":
      return (
        <Svg size={size} className={className}>
          <path d="M9 3h6" />
          <path d="M10 3v5.2L5.2 17.6A2 2 0 0 0 7 20.5h10a2 2 0 0 0 1.8-2.9L14 8.2V3" />
          <path d="M7.2 15.5c2-1 3.6 1 5.6 0s2.7-.8 4 0" />
        </Svg>
      );

    case "JavaScript":
      return (
        <Svg size={size} className={className}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10.5 10.5v5a1.5 1.5 0 0 1-3 0" />
          <path d="M16.8 11.2a1.6 1.6 0 0 0-2.6.3c-.4.9.3 1.4 1.3 1.7 1 .3 1.6.8 1.3 1.8a1.6 1.6 0 0 1-2.8.4" />
        </Svg>
      );

    case "HTML":
      return (
        <Svg size={size} className={className}>
          <path d="M4 3h16l-1.5 15L12 21l-6.5-3L4 3Z" />
          <path d="M15.5 7.5H8.8l.3 4h6.1l-.4 4.2-2.8.9-2.8-.9-.2-1.8" />
        </Svg>
      );

    case "CSS":
      return (
        <Svg size={size} className={className}>
          <path d="M4 3h16l-1.5 15L12 21l-6.5-3L4 3Z" />
          <path d="M8.5 7.5h7l-.4 4H9.5" />
          <path d="M15.1 11.5l-.4 4.2-2.7.9-2.7-.9-.2-1.7" />
        </Svg>
      );

    case "PostgreSQL":
      return (
        <Svg size={size} className={className}>
          <path d="M12 4.5c-4.4 0-7.5 2.7-7.5 6.8 0 3 1.7 4.9 3.8 5.4v2.6c0 1.1.9 1.7 1.8 1.7s1.5-.7 1.5-1.8v-4.2" />
          <path d="M12 4.5c4.4 0 7.5 2.7 7.5 6.8 0 3-1.7 4.9-3.8 5.4" />
          <path d="M6.8 8.3c-1.8-2-3.3-.6-2.5 2" />
          <path d="M17.2 8.3c1.8-2 3.3-.6 2.5 2" />
          <circle cx="9.6" cy="10.2" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="14.4" cy="10.2" r="0.8" fill="currentColor" stroke="none" />
        </Svg>
      );

    case "MySQL":
      return (
        <Svg size={size} className={className}>
          <path d="M4 17.5c2.2-6 7.5-10.5 14.5-10.5 1 0 1.8.4 2.2 1-2.5.8-4.5 2.6-5.2 5.2-.7 2.4-2.2 4.3-4.5 5.3" />
          <path d="M12 7.5L13.5 4l2.2 2.2" />
          <path d="M4 17.5l-1.5 2.2 2.7-.5" />
          <circle cx="16.5" cy="9.4" r="0.7" fill="currentColor" stroke="none" />
        </Svg>
      );

    case "SQL":
      return (
        <Svg size={size} className={className}>
          <ellipse cx="12" cy="6" rx="7.5" ry="3" />
          <path d="M4.5 6v12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
          <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" />
        </Svg>
      );

    case "NumPy":
      return (
        <Svg size={size} className={className}>
          <path d="M12 2.5L20.5 7.3v9.4L12 21.5l-8.5-4.8V7.3L12 2.5Z" />
          <path d="M3.5 7.3L12 12l8.5-4.7" />
          <path d="M12 12v9.5" />
        </Svg>
      );

    case "Pandas":
      return (
        <Svg size={size} className={className}>
          <rect x="6" y="4" width="2.4" height="16" rx="1" fill="currentColor" stroke="none" />
          <rect x="10.8" y="4" width="2.4" height="4.8" rx="1" fill="currentColor" stroke="none" />
          <rect x="10.8" y="10.6" width="2.4" height="2.4" rx="1" fill="currentColor" stroke="none" />
          <rect x="10.8" y="14.8" width="2.4" height="5.2" rx="1" fill="currentColor" stroke="none" />
          <rect x="15.6" y="4" width="2.4" height="16" rx="1" fill="currentColor" stroke="none" />
        </Svg>
      );

    case "Scikit-learn":
      return (
        <Svg size={size} className={className}>
          <circle cx="9.5" cy="13.5" r="5.5" />
          <circle cx="15.5" cy="10.5" r="4.5" />
          <path d="M5 18.5C8 14.5 13.5 10 20 8" />
        </Svg>
      );

    case "Matplotlib":
      return (
        <Svg size={size} className={className}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 12V3.5" />
          <path d="M12 12l7.3 4.3" />
          <path d="M12 12l-6 6" />
          <circle cx="12" cy="12" r="3.5" />
        </Svg>
      );

    case "Linear Regression":
      return (
        <Svg size={size} className={className}>
          <path d="M4 4v16h16" />
          <path d="M6.5 16.5L19 6.5" />
          <circle cx="8" cy="12" r="1" fill="currentColor" stroke="none" />
          <circle cx="13" cy="13.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="16.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
        </Svg>
      );

    case "Logistic Regression":
      return (
        <Svg size={size} className={className}>
          <path d="M4 4v16h16" />
          <path d="M6 17c4.5 0 4.5-10 9-10h4" />
          <circle cx="7.5" cy="17" r="1" fill="currentColor" stroke="none" />
          <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
        </Svg>
      );

    case "KNN":
      return (
        <Svg size={size} className={className}>
          <circle cx="12" cy="12" r="6.5" strokeDasharray="2.5 2.5" />
          <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
          <circle cx="9.2" cy="8.5" r="1.1" fill="currentColor" stroke="none" />
          <circle cx="15.5" cy="10" r="1.1" fill="currentColor" stroke="none" />
          <circle cx="11" cy="15.8" r="1.1" fill="currentColor" stroke="none" />
        </Svg>
      );

    case "Decision Trees":
      return (
        <Svg size={size} className={className}>
          <circle cx="12" cy="5" r="2" />
          <circle cx="6.5" cy="13" r="2" />
          <circle cx="17.5" cy="13" r="2" />
          <circle cx="4.5" cy="19.5" r="1.5" />
          <circle cx="9.5" cy="19.5" r="1.5" />
          <path d="M10.7 6.5L7.6 11.2" />
          <path d="M13.3 6.5l3.1 4.7" />
          <path d="M5.8 14.9L4.9 18" />
          <path d="M7.5 14.8L9 18" />
        </Svg>
      );

    case "Random Forest":
      return (
        <Svg size={size} className={className}>
          <path d="M6.5 19v-6" />
          <path d="M6.5 6L3.5 13h6L6.5 6Z" />
          <path d="M12 19v-7.5" />
          <path d="M12 4L8.5 11.5h7L12 4Z" />
          <path d="M17.5 19v-6" />
          <path d="M17.5 6l-3 7h6l-3-7Z" />
        </Svg>
      );

    case "K-Means":
      return (
        <Svg size={size} className={className}>
          <path d="M7.5 6.5v3M6 8h3" />
          <circle cx="5" cy="10.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="10.5" cy="7" r="1" fill="currentColor" stroke="none" />
          <path d="M16.5 14.5v3M15 16h3" />
          <circle cx="13.5" cy="17.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="19" cy="14" r="1" fill="currentColor" stroke="none" />
          <path d="M4 17L20 7" strokeDasharray="2 2.5" />
        </Svg>
      );

    case "DBSCAN":
      return (
        <Svg size={size} className={className}>
          <path d="M5 13.5c0-4 3.5-7 7.5-7 3.8 0 6.5 2.4 6.5 5.8 0 3.2-2.6 5.7-6.2 5.7-3.4 0-7.8-1.2-7.8-4.5Z" />
          <circle cx="9.5" cy="12" r="1.1" fill="currentColor" stroke="none" />
          <circle cx="12.5" cy="10" r="1.1" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="13.5" r="1.1" fill="currentColor" stroke="none" />
          <circle cx="11" cy="14.5" r="1.1" fill="currentColor" stroke="none" />
          <circle cx="19.5" cy="5.5" r="1.1" fill="currentColor" stroke="none" />
        </Svg>
      );

    case "Flutter":
      return (
        <Svg size={size} className={className}>
          <path d="M14.2 3L5.2 12l2.8 2.8L19.8 3h-5.6Z" fill="currentColor" stroke="none" />
          <path d="M14.2 11.4L9.5 16.1l4.7 4.9h5.6l-4.8-4.9 4.8-4.7h-5.6Z" fill="currentColor" stroke="none" />
        </Svg>
      );

    case "Dart":
      return (
        <Svg size={size} className={className}>
          <path d="M5.5 7.5L13 3l7.5 7.5v5.8L16.3 20.5H9.2L4.5 15.8V9.2l1-1.7Z" />
          <path d="M7.5 8.5L16.5 17.5" />
          <path d="M13 3l-5.5 5.5v7.3" />
        </Svg>
      );

    case "Android SDK":
      return (
        <Svg size={size} className={className}>
          <path d="M5 14a7 7 0 0 1 14 0v2H5v-2Z" />
          <path d="M8.5 8.2L7 5.5" />
          <path d="M15.5 8.2L17 5.5" />
          <circle cx="9.5" cy="11.5" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="11.5" r="0.8" fill="currentColor" stroke="none" />
          <path d="M4 19h16" />
        </Svg>
      );

    case "Hive":
      return (
        <Svg size={size} className={className}>
          <path d="M12 3l4 2.3v4.6L12 12.2l-4-2.3V5.3L12 3Z" />
          <path d="M8 10l4 2.3v4.6L8 19.2l-4-2.3v-4.6L8 10Z" />
          <path d="M16 10l4 2.3v4.6L16 19.2l-4-2.3v-4.6L16 10Z" />
        </Svg>
      );

    case "REST APIs":
      return (
        <Svg size={size} className={className}>
          <circle cx="5.5" cy="12" r="2.2" />
          <circle cx="18.5" cy="12" r="2.2" />
          <path d="M8.5 9.5h7l-2-2" />
          <path d="M15.5 14.5h-7l2 2" />
        </Svg>
      );

    default:
      return (
        <Svg size={size} className={className}>
          <path d="M8 8l-4 4 4 4" />
          <path d="M16 8l4 4-4 4" />
          <path d="M13.5 5l-3 14" />
        </Svg>
      );
  }
}
