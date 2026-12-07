import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import hero from "@/assets/hero.jpg.asset.json";
import santa from "@/assets/santa.jpg.asset.json";
import mockup from "@/assets/mockup.jpg.asset.json";
import { BuyButton } from "@/components/landing/BuyButton";
import { Snow } from "@/components/landing/Snow";
import { SectionLabel } from "@/components/landing/SectionLabel";
import { initMetaPixel, trackEvent } from "@/lib/meta-pixel";
import { PRICE_LABEL, PRICE_VALUE, PRODUCT_NAME } from "@/lib/offer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cartinhas do Papai Noel — Especial de Natal" },
      { name: "description", content: "Surpreenda seus filhos neste Natal com as Cartinhas do Papai Noel. Material digital por R$ 19,90." },
    ],
  }),
  component: Index,
});

const benefits = [
  { icon: "✉", title: "Um momento para compartilhar", text: "Uma experiência especial para viver junto com as crianças nesta época do ano." },
  { icon: "✦", title: "Clima natalino criativo", text: "Uma forma diferente e encantadora de entrar no espírito do Natal em casa." },
  { icon: "⚡", title: "Praticidade digital", text: "Material digital: você compra online, sem esperar entrega pelos correios." },
  { icon: "♥", title: "Lembranças em família", text: "Uma oportunidade de criar memórias de Natal que podem ser guardadas." },
];

const steps = [
  { n: "1", title: "Clique no botão", text: "Toque em qualquer botão de compra desta página para acessar o checkout." },
  { n: "2", title: "Finalize na Ticto", text: "Conclua seu pagamento com segurança pela plataforma Ticto." },
  { n: "3", title: "Receba as instruções", text: "Siga as orientações do produtor para receber e utilizar o material." },
];

const faqs = [
  { q: "O produto é físico ou digital?", a: "As Cartinhas do Papai Noel são um produto digital. Nada é enviado pelos correios." },
  { q: "Como recebo o material?", a: "Após a confirmação do pagamento, as instruções de acesso são enviadas pelo produtor, normalmente para o e-mail informado na compra." },
  { q: "Como faço para comprar?", a: "Clique em qualquer botão de compra desta página. Você será levado ao checkout seguro da Ticto para finalizar o pedido." },
  { q: "Posso acessar pelo celular?", a: "A compra pode ser feita pelo celular. Os detalhes de acesso ao material são informados pelo produtor após a compra." },
  { q: "Preciso imprimir as cartinhas?", a: "A forma de uso do material é explicada pelo produtor nas instruções enviadas após a compra." },
];

function Price({ light = false }: { light?: boolean }) {
  return (
    <p className={light ? "text-cream/80" : "text-cream/80"}>
      <span className="text-sm uppercase tracking-widest">Por apenas</span>{" "}
      <span className="font-serif text-4xl font-bold text-gold sm:text-5xl">{PRICE_LABEL}</span>
    </p>
  );
}

function Index() {
  const productRef = useRef<HTMLElement>(null);
  useEffect(() => {
    initMetaPixel();
    const el = productRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) {
        trackEvent("ViewContent", { content_name: PRODUCT_NAME, value: PRICE_VALUE, currency: "BRL" });
        io.disconnect();
      }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <main className="bg-navy-deep text-cream">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,oklch(0.3_0.09_265),transparent_60%),linear-gradient(to_bottom,oklch(0.16_0.06_268),oklch(0.13_0.05_270))]">
        <Snow />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-8 sm:pt-14 lg:grid-cols-2 lg:gap-14 lg:pb-24 lg:pt-20">
          <div>
            <p className="font-serif text-lg text-cream">🎄 {PRODUCT_NAME}</p>
            <span className="mt-6 inline-block rounded-full border border-gold/50 bg-xmas-red/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-cream">Especial de Natal</span>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
              Neste Natal, surpreenda seus filhos com a magia das <span className="italic text-gold">Cartinhas do Papai Noel</span>.
            </h1>
            <p className="mt-5 max-w-xl text-base text-cream/80 sm:text-lg">
              Prepare um momento especial em família com um material digital criado para entrar no clima mais encantador do ano.
            </p>
            <div className="mt-7"><Price /></div>
            <div className="mt-6 flex flex-col items-start gap-3">
              <BuyButton size="xl" className="w-full sm:w-auto">Quero minhas cartinhas</BuyButton>
              <p className="text-sm text-cream/60">🔒 Compra online • Produto digital</p>
            </div>
          </div>
          <div className="relative">
            <div aria-hidden className="absolute -inset-6 rounded-[2.5rem] bg-gold/20 blur-3xl" />
            <img src={hero.url} alt="Envelopes e cartas do Papai Noel com selo de cera em uma noite de Natal com neve" width={1472} height={1104} fetchPriority="high"
              className="relative aspect-[4/3] w-full rounded-3xl border border-gold/30 object-cover shadow-2xl" />
          </div>
        </div>
      </section>

      {/* CONEXÃO */}
      <section className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 lg:grid-cols-2">
        <img src={santa.url} alt="Papai Noel escrevendo uma carta à luz de velas" width={1472} height={1104} loading="lazy"
          className="order-2 aspect-[4/3] w-full rounded-3xl border border-gold/20 object-cover shadow-xl lg:order-1" />
        <div className="order-1 lg:order-2">
          <SectionLabel>A magia do Natal</SectionLabel>
          <h2 className="mt-4 font-serif text-3xl font-bold leading-tight sm:text-4xl">Alguns momentos de Natal ficam <span className="text-gold">guardados para sempre.</span></h2>
          <p className="mt-5 text-cream/80">O Natal é uma das épocas mais especiais da infância. A expectativa, a imaginação e a alegria de viver essa data tornam cada pequeno detalhe importante.</p>
          <p className="mt-4 text-cream/80">Com as Cartinhas do Papai Noel, você pode preparar um momento especial e fazer parte dessa experiência com seus filhos.</p>
        </div>
      </section>

      {/* PRODUTO */}
      <section ref={productRef} className="bg-[linear-gradient(to_bottom,transparent,oklch(0.2_0.07_266),transparent)] py-20">
        <div className="mx-auto max-w-5xl px-5 text-center">
          <div className="flex justify-center"><SectionLabel>O produto</SectionLabel></div>
          <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">Conheça as <span className="text-gold">Cartinhas do Papai Noel</span></h2>
          <p className="mx-auto mt-4 max-w-2xl text-cream/75">Um material digital pensado para deixar o Natal das crianças ainda mais encantador.</p>
          <img src={mockup.url} alt="Ilustração de cartas natalinas com borda dourada e envelope vermelho" width={1472} height={1104} loading="lazy"
            className="mx-auto mt-10 aspect-[4/3] w-full max-w-3xl rounded-3xl border border-gold/30 object-cover shadow-2xl" />
          <p className="mt-3 text-xs text-cream/50">Imagem ilustrativa.</p>
          <div className="mt-8"><BuyButton>Quero minhas cartinhas</BuyButton></div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionLabel>Por que ter as cartinhas</SectionLabel>
        <h2 className="mt-4 max-w-2xl font-serif text-3xl font-bold sm:text-4xl">Um jeito especial de <span className="text-gold">viver o Natal</span> em família</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div key={b.title} className="rounded-2xl border border-gold/20 bg-white/[0.04] p-6 backdrop-blur-sm">
              <div aria-hidden className="grid size-12 place-items-center rounded-full bg-gold/15 text-xl text-gold">{b.icon}</div>
              <h3 className="mt-4 font-serif text-xl font-semibold">{b.title}</h3>
              <p className="mt-2 text-sm text-cream/70">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionLabel>Como funciona</SectionLabel>
        <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">Prepare tudo em <span className="text-gold">poucos passos</span></h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="relative rounded-2xl border border-gold/20 bg-gradient-to-b from-white/[0.06] to-transparent p-6">
              <span className="font-serif text-5xl font-bold text-gold/80">{s.n}</span>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-cream/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* OFERTA */}
      <section id="oferta" className="px-5 py-20">
        <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-gold/40 bg-[radial-gradient(circle_at_top,oklch(0.32_0.1_265),oklch(0.17_0.06_268))] px-6 py-14 text-center shadow-2xl sm:px-12">
          <Snow />
          <div className="relative">
            <span className="inline-block rounded-full bg-xmas-red px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em]">Especial de Natal</span>
            <h2 className="mt-5 font-serif text-3xl font-bold sm:text-4xl">Prepare um Natal ainda mais especial</h2>
            <p className="mt-4 text-cream/75">{PRODUCT_NAME} • Produto digital</p>
            <div className="mt-6"><Price /></div>
            <div className="mt-8"><BuyButton size="xl" className="w-full sm:w-auto">Quero comprar agora</BuyButton></div>
            <p className="mt-4 text-sm text-cream/60">🔒 Adquira seu material digital pelo checkout seguro da Ticto.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 py-20">
        <div className="flex justify-center"><SectionLabel>Dúvidas</SectionLabel></div>
        <h2 className="mt-4 text-center font-serif text-3xl font-bold sm:text-4xl">Perguntas frequentes</h2>
        <div className="mt-10 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-gold/20 bg-white/[0.04] px-6 py-5 open:bg-white/[0.07]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {f.q}<span aria-hidden className="shrink-0 text-2xl text-gold transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-cream/75">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CHAMADA FINAL */}
      <section className="relative overflow-hidden px-5 pb-24 pt-10 text-center">
        <Snow />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl font-bold leading-tight sm:text-5xl">Neste Natal, prepare um momento especial para <span className="italic text-gold">quem você mais ama.</span></h2>
          <p className="mt-5 text-cream/75">Conheça as Cartinhas do Papai Noel e descubra como esse material pode fazer parte da sua celebração.</p>
          <div className="mt-6"><Price /></div>
          <div className="mt-8"><BuyButton size="xl" className="w-full sm:w-auto">Acessar e comprar agora</BuyButton></div>
        </div>
      </section>

      <footer className="border-t border-gold/15 px-5 py-8 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} {PRODUCT_NAME}. Pagamento processado pela Ticto.
      </footer>
    </main>
  );
}
