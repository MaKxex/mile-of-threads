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
        <dl class="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-8 gap-y-3 phone:grid-cols-1 phone:gap-x-0 phone:gap-y-1">
          <For each={FIELDS}>
            {(key) => (
              <>
                <dt class="text-ink-subtle phone:mt-2 phone:first:mt-0">{t(`details.${key}` as TKey)}</dt>
                <dd class="min-w-0 break-words text-ink phone:mb-1">{details()[key] ?? '—'}</dd>
              </>
            )}
          </For>
        </dl>
      </Loading>
    </LegalPage>
  );
}
