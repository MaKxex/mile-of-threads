import type { JSX } from '@solidjs/web';

function Svg(props: { class?: string; children: JSX.Element }) {
  return (
    <svg
      class={props.class}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      {props.children}
    </svg>
  );
}

type IconProps = { class?: string };

export const Mark = (p: IconProps) => (
  <Svg class={p.class}>
    <circle cx="12" cy="12" r="8" />
    <path d="M5 19L19 5" />
    <path d="M15 5h4v4" />
  </Svg>
);

export const PlusCircle = (p: IconProps) => (
  <Svg class={p.class}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12h8" />
    <path d="M12 8v8" />
  </Svg>
);

export const Bag = (p: IconProps) => (
  <Svg class={p.class}>
    <path d="M6 8h12l1 12H5L6 8Z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </Svg>
);

export const Upload = (p: IconProps) => (
  <Svg class={p.class}>
    <path d="M12 15V4" />
    <polyline points="7 9 12 4 17 9" />
    <path d="M5 17v2a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2" />
  </Svg>
);

export const Heart = (p: IconProps) => (
  <Svg class={p.class}>
    <path d="M12 20.5s-7-4.5-9-8.5C1.5 9 3.5 5.5 7 5.5c2 0 3.5 1 5 2.8 1.5-1.8 3-2.8 5-2.8 3.5 0 5.5 3.5 4 6.5-2 4-9 8.5-9 8.5Z" />
  </Svg>
);

export const ArrowLeft = (p: IconProps) => (
  <Svg class={p.class}>
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </Svg>
);

export const ArrowRight = (p: IconProps) => (
  <Svg class={p.class}>
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </Svg>
);

export const Pause = (p: IconProps) => (
  <Svg class={p.class}>
    <line x1="9" y1="6" x2="9" y2="18" />
    <line x1="15" y1="6" x2="15" y2="18" />
  </Svg>
);

export const Play = (p: IconProps) => (
  <Svg class={p.class}>
    <polygon points="8 6 19 12 8 18 8 6" fill="currentColor" stroke="none" />
  </Svg>
);

export const Instagram = (p: IconProps) => (
  <Svg class={p.class}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="0.6" fill="currentColor" />
  </Svg>
);

export const Telegram = (p: IconProps) => (
  <Svg class={p.class}>
    <path d="M21 4L3 11l6 2.5L11.5 20l3-4.5L19 19 21 4Z" />
    <path d="M9 13.5L21 4" />
  </Svg>
);

export const Mail = (p: IconProps) => (
  <Svg class={p.class}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="M4 7.5l8 6 8-6" />
  </Svg>
);

export const Etsy =(p: IconProps) => (
  <Svg class={p.class}>
    <path d="M16 5H9v14h7" />
    <path d="M9 12h5" />
  </Svg>
);

export const Facebook = (p: IconProps) => (
  <Svg class={p.class}>
    <path d="M14.5 21v-8h2.7l.5-3.2h-3.2V7.9c0-.9.4-1.6 1.7-1.6h1.6V3.4C17.5 3.3 16.6 3 15.4 3 13 3 11.3 4.5 11.3 7.2v2.6H8.5V13h2.8v8" />
  </Svg>
);

export const PartnerIcons = {
  plus: () => (
    <Svg>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v8" />
      <path d="M8 12h8" />
    </Svg>
  ),
  star: () => (
    <Svg>
      <polygon points="12 3 15 9 21 10 16.5 14.5 17.5 21 12 18 6.5 21 7.5 14.5 3 10 9 9 12 3" />
    </Svg>
  ),
  square: () => (
    <Svg>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3" />
    </Svg>
  ),
  peak: () => (
    <Svg>
      <path d="M4 17l6-10 4 6 3-4 3 8H4z" />
    </Svg>
  ),
  drop: () => (
    <Svg>
      <path d="M12 3c4 4 6 7.5 6 11a6 6 0 1 1-12 0c0-3.5 2-7 6-11z" />
    </Svg>
  ),
  rings: () => (
    <Svg>
      <circle cx="9" cy="12" r="5" />
      <circle cx="15" cy="12" r="5" />
    </Svg>
  ),
};
