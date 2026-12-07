import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import hero from "@/assets/hero-1280.webp.asset.json";
import heroSmall from "@/assets/hero-640.webp.asset.json";
import santa from "@/assets/santa-1280.webp.asset.json";
import santaSmall from "@/assets/santa-640.webp.asset.json";
import mockup from "@/assets/mockup-1280.webp.asset.json";
import mockupSmall from "@/assets/mockup-640.webp.asset.json";
import { BuyButton } from "@/components/landing/BuyButton";
import { useLandingMotion } from "@/hooks/use-landing-motion";
import { Snow } from "@/components/landing/Snow";
import { SectionLabel } from "@/components/landing/SectionLabel";
import { initMetaPixel, trackEvent } from "@/lib/meta-pixel";
import { PRICE_LABEL, PRICE_VALUE, PRODUCT_NAME } from "@/lib/offer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cartinhas do Papai Noel — Especial de Natal" },
      { name: "description", content: "Cartinhas do Papai Noel: material digital para o Natal em família por R$ 19,90." },
      { property: "og:title", content: "Cartinhas do Papai Noel — Especial de Natal" },
      { property: "og:description", content: "Material digital para o Natal em família por R$ 19,90." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const benefits = [
  { icon: "✉", title: "Natal com as crianças", text: "Um momento para viver juntos." },
  { icon: "✦", title: "Imaginação natalina", text: "Cartinhas no clima do Natal." },
  { icon: "⚡", title: "Material digital", text: "Sem entrega pelos correios." },
  { icon: "♥", title: "Tempo em família", text: "Uma lembrança para compartilhar." },
];

const steps = [
  { n: "1", title: "Acesse o checkout", text: "Clique no botão de compra." },
  { n: "2", title: "Pague na Ticto", text: "Finalize seu pedido na plataforma." },
  { n: "3", title: "Acesse o material", text: "Siga as instruções do produtor." },
];

const faqs = [
  { q: "É um produto digital?", a: "Sim. Não há envio pelos correios." },
  { q: "Como recebo as cartinhas?", a: "Após o pagamento, siga as instruções de acesso enviadas pelo produtor." },
  { q: "Como faço para comprar?", a: "Use um dos botões desta página e finalize o pedido na Ticto." },
  { q: "Posso comprar pelo celular?", a: "Sim. O checkout pode ser acessado pelo celular." },
  { q: "Preciso imprimir?", a: "Confira a forma de uso nas instruções do produtor." },
];

function Price() {
  return (
    <p className="price-line text-cream/80">
      <span className="text-sm uppercase tracking-widest">Por apenas</span>{" "}
      <span className="font-serif text-4xl font-bold text-gold sm:text-5xl">{PRICE_LABEL}</span>
    </p>
  );
}

function Index() {
  const productRef = useRef<HTMLElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const showSticky = useLandingMotion(mainRef);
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
    <main ref={mainRef} className="landing bg-navy-deep text-cream">
      {/* HERO */}
      <section data-hero className="landing-hero relative overflow-hidden">
        <Snow />
        <div className="hero-grid relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-8 sm:pt-14 lg:grid-cols-2 lg:gap-14 lg:pb-24 lg:pt-20">
          <div>
            <p className="font-serif text-lg text-cream">🎄 {PRODUCT_NAME}</p>
            <span className="mt-6 inline-block rounded-full border border-gold/50 bg-xmas-red/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-cream">Especial de Natal</span>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
              A magia do Natal<br /><span className="italic text-gold">em uma cartinha.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-cream/80 sm:text-lg">
              Cartinhas do Papai Noel: material digital para compartilhar com seus filhos neste Natal.
            </p>
            <div className="mt-7"><Price /></div>
            <div className="mt-6 flex flex-col items-start gap-3">
              <BuyButton size="xl" className="w-full sm:w-auto">Quero minhas cartinhas</BuyButton>
              <p className="text-sm text-cream/60">🔒 Compra online • Produto digital</p>
            </div>
          </div>
          <div className="hero-image relative">
            <div aria-hidden className="absolute -inset-6 rounded-[2.5rem] bg-gold/20 blur-3xl" />
            <img src={hero.url} srcSet={`${heroSmall.url} 640w, ${hero.url} 1280w`} sizes="(min-width: 1024px) 600px, calc(100vw - 32px)" decoding="async" alt="Envelopes e cartas do Papai Noel com selo de cera em uma noite de Natal com neve" width={1280} height={960} fetchPriority="high"
              className="relative aspect-[4/3] w-full rounded-3xl border border-gold/30 object-cover shadow-2xl" />
          </div>
        </div>
      </section>

      {/* CONEXÃO */}
      <section className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 lg:grid-cols-2">
        <img src={santa.url} srcSet={`${santaSmall.url} 640w, ${santa.url} 1280w`} sizes="(min-width: 1024px) 600px, calc(100vw - 32px)" decoding="async" alt="Papai Noel escrevendo uma carta à luz de velas" width={1280} height={960} loading="lazy"
          className="order-2 aspect-[4/3] w-full rounded-3xl border border-gold/20 object-cover shadow-xl lg:order-1" />
        <div className="order-1 lg:order-2">
          <SectionLabel>A magia do Natal</SectionLabel>
          <h2 className="mt-4 font-serif text-3xl font-bold leading-tight sm:text-4xl">Uma carta. <span className="text-gold">Um Natal para lembrar.</span></h2>
          <p className="mt-5 text-cream/80">A espera pelo Papai Noel faz parte da infância. Inclua as cartinhas nesse momento em família.</p>
        </div>
      </section>

      {/* PRODUTO */}
      <section ref={productRef} className="product-section py-20">
        <div className="mx-auto max-w-5xl px-5 text-center">
          <div className="flex justify-center"><SectionLabel>O produto</SectionLabel></div>
          <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">Conheça as <span className="text-gold">Cartinhas do Papai Noel</span></h2>
          <p className="mx-auto mt-4 max-w-2xl text-cream/75">Cartinhas digitais para o Natal em família.</p>
          <img src={mockup.url} srcSet={`${mockupSmall.url} 640w, ${mockup.url} 1280w`} sizes="(min-width: 1024px) 600px, calc(100vw - 32px)" decoding="async" alt="Ilustração de cartas natalinas com borda dourada e envelope vermelho" width={1280} height={960} loading="lazy"
            className="mx-auto mt-10 aspect-[4/3] w-full max-w-3xl rounded-3xl border border-gold/30 object-cover shadow-2xl" />
          <p className="mt-3 text-xs text-cream/50">Imagem ilustrativa.</p>
          <div className="mt-8"><BuyButton>Quero minhas cartinhas</BuyButton></div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionLabel>Por que ter as cartinhas</SectionLabel>
        <h2 className="mt-4 max-w-2xl font-serif text-3xl font-bold sm:text-4xl">Para <span className="text-gold">viver juntos.</span></h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div key={b.title} className="rounded-2xl border border-gold/20 bg-cream/[0.04] p-6 backdrop-blur-sm">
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
        <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">Da compra às cartinhas: <span className="text-gold">3 passos.</span></h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="relative rounded-2xl border border-gold/20 bg-gradient-to-b from-cream/[0.06] to-transparent p-6">
              <span className="font-serif text-5xl font-bold text-gold/80">{s.n}</span>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-cream/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* OFERTA */}
      <section id="oferta" className="px-5 py-20">
        <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-gold/40 offer-panel px-6 py-14 text-center shadow-2xl sm:px-12">
          <Snow />
          <div className="relative">
            <span className="inline-block rounded-full bg-xmas-red px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em]">Especial de Natal</span>
            <h2 className="mt-5 font-serif text-3xl font-bold sm:text-4xl">Suas cartinhas de Natal</h2>
            <p className="mt-4 text-cream/75">{PRODUCT_NAME} • Produto digital</p>
            <div className="mt-6"><Price /></div>
            <div className="mt-8"><BuyButton size="xl" className="w-full sm:w-auto">Quero comprar agora</BuyButton></div>
            <p className="mt-4 text-sm text-cream/60">🔒 Pagamento pela Ticto</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 py-20">
        <div className="flex justify-center"><SectionLabel>Dúvidas</SectionLabel></div>
        <h2 className="mt-4 text-center font-serif text-3xl font-bold sm:text-4xl">Perguntas frequentes</h2>
        <div className="mt-10 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-gold/20 bg-cream/[0.04] px-6 py-5 open:bg-cream/[0.07]">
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
          <h2 className="font-serif text-3xl font-bold leading-tight sm:text-5xl">Leve as cartinhas para <span className="italic text-gold">o seu Natal.</span></h2>
          <p className="mt-5 text-cream/75">Material digital. Um momento com seus filhos.</p>
          <div className="mt-6"><Price /></div>
          <div className="mt-8"><BuyButton size="xl" className="w-full sm:w-auto">Acessar e comprar agora</BuyButton></div>
        </div>
      </section>

      <div data-testid="mobile-checkout" className="mobile-checkout" hidden={!showSticky}>
        <BuyButton className="w-full">Comprar agora — {PRICE_LABEL}</BuyButton>
      </div>
      <footer className="border-t border-gold/15 px-5 py-8 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} {PRODUCT_NAME}. Pagamento processado pela Ticto.
      </footer>
    </main>
  );
}
