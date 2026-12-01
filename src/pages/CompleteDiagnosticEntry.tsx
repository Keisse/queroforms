import { useEffect, useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { getSession } from '../lib/auth';
import PublicQuiz from './PublicQuiz';
import './completeDiagnosticEntry.css';

const opensAt = Date.parse('2026-12-09T00:00:00-03:00');

export default function CompleteDiagnosticEntry() {
  const [open, setOpen] = useState(() => Date.now() >= opensAt);
  const [adminPreview, setAdminPreview] = useState(false);

  useEffect(() => {
    if (open) return;
    const timer = window.setTimeout(() => setOpen(true), Math.max(0, opensAt - Date.now()));
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('preview') !== 'draft') return;
    let active = true;
    getSession().then(session => {
      if (active) setAdminPreview(session?.user.app_metadata?.role === 'admin');
    }).catch(() => {});
    return () => { active = false; };
  }, []);

  if (open || adminPreview) return <PublicQuiz />;

  return (
    <main className="complete-entry">
      <section className="complete-entry-card" aria-labelledby="complete-entry-title">
        <p className="complete-entry-course">Formação em Gestão de Projetos com IA</p>
        <p className="complete-entry-date"><CalendarDays aria-hidden="true" size={20} /> Aula inaugural · 09/12/2026</p>
        <h1 id="complete-entry-title">Seu diagnóstico abre em 9 de dezembro</h1>
        <p>O Diagnóstico de Maturidade Completo em IA para Gestão de Projetos será liberado no dia da aula inaugural. Suas respostas ajudarão o professor a adaptar os exemplos e as atividades das aulas ao vivo aos desafios da turma.</p>
        <details className="complete-entry-schedule">
          <summary>Consultar cronograma da formação</summary>
          <p>Já disponíveis na plataforma: Fundamentos da Gestão de Projetos e O Gestor de Projetos.</p>
          <p>Encontros ao vivo via Zoom, às quartas-feiras:</p>
          <ul>
            <li>06/01/2027</li>
            <li>10/03/2027</li>
            <li>05/05/2027</li>
            <li>07/07/2027</li>
            <li>08/09/2027</li>
            <li>10/11/2027</li>
          </ul>
          <p>Consulte a área de membros para acessar o Zoom e os bônus.</p>
        </details>
      </section>
    </main>
  );
}
