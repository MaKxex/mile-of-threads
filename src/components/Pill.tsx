import type { JSX } from '@solidjs/web';
import { Show, type ParentProps } from 'solid-js';

type PillProps = ParentProps<{
  /** Renders an <a> when set, a <button> otherwise. */
  href?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  size?: 'lg' | 'md' | 'sm';
  /** High-contrast dark fill for use on light, busy backgrounds. */
  solid?: boolean;
  /** Dark ink fill (used for dark buttons that must stand out on light cards). */
  ink?: boolean;
  icon?: JSX.Element;
  /** Nudge the icon up on hover. */
  lift?: boolean;
  /** Pull the label closer to the icon. */
  tight?: boolean;
  class?: string;
}>;

export function Pill(props: PillProps) {
  const cls = () => [
    'group inline-flex items-center justify-center gap-2 rounded-pill font-bold whitespace-nowrap',
    'transition-[background-color,scale] duration-[150ms,120ms] ease-snappy active:scale-98',
    props.ink
      ? 'bg-ink text-pill hover:bg-ink/90'
      : props.solid
        ? 'bg-pill text-ink'
        : 'bg-pill text-ink hover:bg-pill/80',
    props.size === 'sm'
      ? 'h-[42px] px-7 text-caption'
      : props.size === 'lg'
        ? 'h-16 gap-3 px-12 text-xl phone:h-12 phone:px-5 phone:text-[clamp(14.3px,4.62vw,17.6px)]'
        : 'h-11 px-8 text-base',
    props.class,
  ];

  const inner = () => (
    <>
      <Show when={props.icon}>
        <span
          class={[
            'flex shrink-0 transition-transform duration-150 ease-snappy [&>svg]:size-full',
            props.size === 'lg' ? 'size-5 phone:hidden' : 'size-3.75',
            props.lift && 'group-hover:-translate-y-0.5',
            props.tight && '-mr-1',
          ]}
        >
          {props.icon}
        </span>
      </Show>
      <span>{props.children}</span>
    </>
  );

  return (
    <Show
      when={props.href}
      fallback={
        <button type={props.type ?? 'button'} class={cls()} onClick={props.onClick}>
          {inner()}
        </button>
      }
    >
      <a href={props.href} class={cls()}>
        {inner()}
      </a>
    </Show>
  );
}
