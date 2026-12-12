import { Link } from 'react-router-dom';
import '../styles/content-cleanup.css';

export function NotFoundPage() {
  return (
    <main className="blue-clean-content">
      <section className="blue-clean-hero">
        <p className="eyebrow">404 / Seite nicht gefunden</p>
        <h1>Du bist wohl <span>abgetrieben.</span></h1>
        <p>Diese Seite ist nicht mehr auf Kurs. Wir bringen dich zurück ans Ufer.</p>
        <Link className="blue-action primary" to="/">Zurück ans Ufer →</Link>
      </section>
    </main>
  );
}
