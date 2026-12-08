import type { JSX } from '@solidjs/web';
import { richText } from '@solid-primitives/i18n';
import { Accent } from './Accent';

const RICH_TAGS = { accent: (children: JSX.Element) => <Accent>{children}</Accent> };

/** Renders a translation with `<accent>…</accent>` spans and `\n` line breaks. */
export function Rich(props: { text: string }) {
  return <>{props.text.split('\n').flatMap((line, i) => [i > 0 && <br />, richText(line, RICH_TAGS)])}</>;
}
