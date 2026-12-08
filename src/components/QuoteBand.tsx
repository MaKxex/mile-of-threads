import { reveal, REVEAL_UP } from '../lib/reveal';
import { t } from '../i18n';
import RequestForm from './RequestForm';
import { Rich } from './Rich';
import { SectionTitle } from './SectionTitle';

export default function QuoteBand() {
  return (
    <section
      class="flex min-h-[770px] w-full flex-col items-center justify-center bg-band-quote px-5 py-24"
      id="testimonials"
      aria-labelledby="commission-title"
    >
      <SectionTitle class="mb-10 text-center phone:mb-8" id="commission-title">
        <Rich text={t('quote.title')} />
      </SectionTitle>
      <div
        class={`${REVEAL_UP} w-full max-w-200 rounded-quote bg-quote p-9 phone:p-6`}
        id="commission"
        ref={reveal}
      >
        <RequestForm />
      </div>
    </section>
  );
}
