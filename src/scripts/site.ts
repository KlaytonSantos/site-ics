/**
 * Comportamentos globais leves: revelação ao rolar, estado do cabeçalho,
 * anel de progresso de leitura, avisos (toast), peso da página e modo offline.
 */

const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Revelação ao entrar na tela ---------- */
function prepararCascata(): void {
  document.querySelectorAll<HTMLElement>('[data-cascata]').forEach((grupo) => {
    grupo.querySelectorAll<HTMLElement>(':scope > [data-revelar]').forEach((filho, i) => {
      filho.style.setProperty('--i', String(i));
    });
  });
}

const observador = new IntersectionObserver(
  (entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      const alvo = e.target as HTMLElement;
      alvo.classList.add('visivel');
      observador.unobserve(alvo);
    }
  },
  { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
);

function observarTudo(): void {
  document.querySelectorAll('[data-revelar]').forEach((el) => observador.observe(el));
}

/* ---------- Cabeçalho e anel de progresso ---------- */
function acompanharRolagem(): void {
  const cabecalho = document.querySelector<HTMLElement>('[data-cabecalho]');
  const anel = document.querySelector<HTMLElement>('[data-anel-progresso]');
  const arco = anel?.querySelector<SVGPathElement>('[data-arco]');
  let pendente = false;
  const atualizar = () => {
    pendente = false;
    const y = scrollY;
    const total = document.documentElement.scrollHeight - innerHeight;
    const p = total > 0 ? Math.min(1, y / total) : 0;
    cabecalho?.toggleAttribute('data-rolado', y > 24);
    if (anel && arco) {
      anel.toggleAttribute('data-ativo', y > innerHeight * 0.8);
      arco.style.strokeDashoffset = String(100 - p * 100);
      anel.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    }
  };
  addEventListener(
    'scroll',
    () => {
      if (!pendente) {
        pendente = true;
        requestAnimationFrame(atualizar);
      }
    },
    { passive: true },
  );
  atualizar();
  anel?.addEventListener('click', () => scrollTo({ top: 0, behavior: reduzir ? 'auto' : 'smooth' }));
}

/* ---------- Aviso curto (toast) ---------- */
let temporizador: number | undefined;
export function avisar(texto: string): void {
  const aviso = document.querySelector<HTMLElement>('[data-aviso]');
  if (!aviso) return;
  aviso.textContent = texto;
  aviso.setAttribute('data-aberto', '');
  clearTimeout(temporizador);
  temporizador = window.setTimeout(() => aviso.removeAttribute('data-aberto'), 3200);
}

/* ---------- Peso desta página e modo offline ---------- */
function medirPeso(): void {
  const alvo = document.querySelector<HTMLElement>('[data-peso]');
  if (!alvo) return;
  const formatar = new Intl.NumberFormat(document.documentElement.lang || undefined);
  const medir = () => {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    const recursos = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
    const bytes =
      (nav?.encodedBodySize ?? 0) + recursos.reduce((s, r) => s + (r.encodedBodySize || 0), 0);
    if (!bytes) return;
    alvo.textContent = `${formatar.format(Math.round(bytes / 1024))} ${alvo.dataset.unidade ?? ''}`;
    alvo.closest('[data-peso-bloco]')?.removeAttribute('hidden');
  };
  if (document.readyState === 'complete') setTimeout(medir, 400);
  else addEventListener('load', () => setTimeout(medir, 400));
}

function prepararOffline(): void {
  const estado = document.querySelector<HTMLElement>('[data-offline]');
  const atualizar = () => {
    if (!estado) return;
    estado.textContent = (navigator.onLine ? estado.dataset.conectado : estado.dataset.semRede) ?? '';
    estado.parentElement?.toggleAttribute('data-desconectado', !navigator.onLine);
  };
  addEventListener('online', atualizar);
  addEventListener('offline', atualizar);
  atualizar();
  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
    navigator.serviceWorker.register(`${base}sw.js`, { scope: base }).catch(() => {});
  }
}

prepararCascata();
observarTudo();
acompanharRolagem();
medirPeso();
prepararOffline();
