import LegalPage from '../components/LegalPage';
import { t } from '../i18n';

// TODO: replace with the real privacy policy text before launch.
export default function Privacy() {
  return (
    <LegalPage title={t('footer.privacy')}>
      <p>Privacy policy text goes here.</p>
    </LegalPage>
  );
}
