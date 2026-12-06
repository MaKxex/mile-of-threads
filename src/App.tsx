import { Title } from '@solidjs/meta';
import { Loading } from 'solid-js';
import { Router } from './router';
import './styles.css';

export default function App() {
  return (
    <Router>
      {(props) => (
        <>
          <Title>Loop &amp; Needle</Title>
          <Loading fallback={<main>Loading…</main>}>{props.children}</Loading>
        </>
      )}
    </Router>
  );
}
