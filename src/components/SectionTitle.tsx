import type { ParentProps } from 'solid-js';

export function SectionTitle(props: ParentProps<{ class?: string; id?: string }>) {
  return (
    <h2
      id={props.id}
      class={[
        'text-title text-sky-text phone:text-[34px]/10 phone:tracking-[-1px]',
        props.class,
      ]}
    >
      {props.children}
    </h2>
  );
}
