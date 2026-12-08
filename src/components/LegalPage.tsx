import { Title } from '@solidjs/meta';
import type { JSX } from '@solidjs/web';
import { t } from '../i18n';
import { links } from '../lib/links';

export default function LegalPage(props: { title: string; children: JSX.Element }) {
  return (
    <main class="mx-auto min-h-screen max-w-180 px-gutter py-20">
      <Title>{props.title}</Title>
      <a href={links.home} class="text-caption text-ink-muted underline-offset-4 hover:text-ink hover:underline">
        ← {t('footer.back')}
      </a>
      <h1 class="mt-8 mb-8 text-feature text-ink phone:text-[28px]">{props.title}</h1>
      <div class="flex flex-col gap-4 text-ink-muted">{props.children}</div>
    </main>
  );
}
