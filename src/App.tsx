import { Title } from '@solidjs/meta';
import { createEffect, Loading } from 'solid-js';
import { locale, t } from './i18n';
import { Router } from './router';
import './styles.css';

export default function App() {
  createEffect(locale, (l) => {
    document.documentElement.lang = l;
  });

  return (
    <Router>
      {(props) => (
        <>
          <Title>{t('meta.title')}</Title>
          <Loading fallback={<main>Loading…</main>}>{props.children}</Loading>
        </>
      )}
    </Router>
  );
}
