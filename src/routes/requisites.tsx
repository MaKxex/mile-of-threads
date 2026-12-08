import { createMemo, For, Loading } from 'solid-js';
import LegalPage from '../components/LegalPage';
import { t, type TKey } from '../i18n';

const FIELDS = ['companyName', 'registrationNumber', 'vatNumber', 'legalAddress', 'email'] as const;

type Details = Record<(typeof FIELDS)[number], string>;

export default function Requisites() {
  const details = createMemo<Promise<Details>>(async () => {
    const res = await fetch('/documents/shared/legal-properties.json');
    return res.json();
  });

  return (
    <LegalPage title={t('footer.requisites')}>
      <Loading>
        <dl class="grid grid-cols-[max-content_1fr] gap-x-8 gap-y-3">
          <For each={FIELDS}>
            {(key) => (
              <>
                <dt class="text-ink-subtle">{t(`details.${key}` as TKey)}</dt>
                <dd class="text-ink">{details()[key] ?? '—'}</dd>
              </>
            )}
          </For>
        </dl>
      </Loading>
    </LegalPage>
  );
}
