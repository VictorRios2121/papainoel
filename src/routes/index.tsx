import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import hero from "@/assets/hero-1280.webp.asset.json";
import heroSmall from "@/assets/hero-640.webp.asset.json";
import santa from "@/assets/santa-1280.webp.asset.json";
import santaSmall from "@/assets/santa-640.webp.asset.json";
import { BuyButton } from "@/components/landing/BuyButton";
import { Price } from "@/components/landing/Price";
import { useLandingMotion } from "@/hooks/use-landing-motion";
import { Snow } from "@/components/landing/Snow";
import { SectionLabel } from "@/components/landing/SectionLabel";
import { initMetaPixel, trackEvent } from "@/lib/meta-pixel";
import { FULL_PRICE_LABEL, PRICE_VALUE, PRODUCT_NAME } from "@/lib/offer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cartinhas do Papai Noel — Especial de Natal" },
      { name: "description", content: `Material digital para compartilhar com seus filhos neste Natal. ${FULL_PRICE_LABEL}` },
      { property: "og:title", content: "Cartinhas do Papai Noel — Especial de Natal" },
      { property: "og:description", content: `Material digital para o Natal em família. ${FULL_PRICE_LABEL}` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const steps = [
  { n: "1", title: "Realize a compra", text: "Use o botão desta página e finalize seu pedido na Ticto." },
  { n: "2", title: "Siga as instruções de acesso", text: "Após a confirmação do pagamento, siga as orientações fornecidas pelo produtor." },
  { n: "3", title: "Compartilhe com seu filho", text: "Aproveite a experiência das Cartinhas do Papai Noel juntos." },
];

const includedItems = [
  "40 páginas em PDF, prontas para imprimir em casa e personalizar",
  "12 cartas da criança, com modelos guiados para preencher nome, idade, cidade, como se comportou no ano, o presente que mais deseja e um recado especial",
  "Respostas do Papai Noel",
  "Cartas especiais",
  "Certificados",
  "Selos do Polo Norte",
  "Etiquetas para envelope",
  "Espaço na cartinha para escrever o nome à mão",
  "Entrega imediata após o pagamento, por download ou e-mail, pelo sistema da Ticto",
  "Garantia de 7 dias",
];

const faqs = [
  { q: "Como recebo o material?", a: "Produto digital em PDF, com acesso imediato após o pagamento, por download ou e-mail pelo sistema da Ticto. Sem entrega pelos Correios." },
  { q: "Preciso imprimir?", a: "O material foi feito para imprimir em casa e personalizar à mão, incluindo o espaço para o nome da criança." },
  { q: "Tem garantia?", a: "Sim, 7 dias." },
  { q: "Qual o preço total?", a: "R$ 19,90 à vista ou 3x de R$ 7,10, mais taxa de serviço de R$ 2,49, total à vista de R$ 22,39." },
];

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
      <section data-hero className="landing-hero relative overflow-hidden">
        <Snow />
        <div className="hero-grid relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-8 sm:pt-14 lg:grid-cols-2 lg:gap-14 lg:pb-20 lg:pt-16">
          <div className="hero-copy">
            <p className="font-serif text-lg text-cream">🎄 {PRODUCT_NAME}</p>
            <span className="hero-label mt-5 inline-block rounded-full border border-gold/50 bg-xmas-red/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-cream">Especial de Natal • Produto digital</span>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
              E se o Papai Noel <span className="italic text-gold">escrevesse para o seu filho?</span>
            </h1>
            <p className="hero-description mt-5 max-w-xl text-base text-cream/85 sm:text-lg">Um material digital para compartilhar a magia do Natal com seus filhos.</p>
            <p className="hero-access mt-3 max-w-xl text-sm leading-relaxed text-cream/85">Sem entrega pelos Correios. Após a confirmação do pagamento, siga as instruções de acesso fornecidas pelo produtor.</p>
            <div className="hero-purchase mt-6">
              <Price />
              <BuyButton size="xl" className="mt-4 w-full">Quero garantir minha cartinha</BuyButton>
              <p className="mt-3 text-center text-sm text-cream/75">🔒 Compra pela Ticto</p>
            </div>
          </div>
          <div className="hero-image relative">
            <div aria-hidden className="absolute -inset-6 rounded-[2.5rem] bg-gold/20 blur-3xl" />
            <img src={hero.url} srcSet={`${heroSmall.url} 640w, ${hero.url} 1280w`} sizes="(min-width: 1024px) 600px, calc(100vw - 32px)" decoding="async" alt="Envelopes e cartas do Papai Noel com selo de cera em uma noite de Natal com neve" width={1280} height={960} fetchPriority="high" className="relative aspect-[4/3] w-full rounded-3xl border border-gold/30 object-cover shadow-2xl" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionLabel>O que você recebe</SectionLabel>
        <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">Tudo para preparar suas <span className="text-gold">cartinhas de Natal.</span></h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {includedItems.map((item) => (
            <li key={item} className="rounded-2xl border border-gold/20 bg-cream/[0.04] p-6 text-sm leading-relaxed text-cream/85">
              <span aria-hidden className="mr-2 text-gold">✦</span>{item}
            </li>
          ))}
        </ul>
      </section>

      <section ref={productRef} className="product-section px-5 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionLabel>O que é</SectionLabel>
            <h2 className="mt-4 font-serif text-3xl font-bold leading-tight sm:text-4xl">Cartinhas digitais. <span className="text-gold">Um momento em família.</span></h2>
            <p className="mt-5 text-cream/85">As Cartinhas do Papai Noel são um material digital para compartilhar com seus filhos neste Natal. Inclua as cartinhas na espera pelo Papai Noel e na imaginação natalina.</p>
            <p className="mt-4 text-cream/85">Não há envio físico. O produtor fornece as instruções de acesso após a confirmação do pagamento.</p>
            <p className="mt-5 font-serif text-xl text-gold">O Natal está chegando. Viva esse momento juntos.</p>
            <div className="mt-6"><BuyButton className="w-full sm:w-auto">Quero garantir minha cartinha</BuyButton></div>
          </div>
          <figure>
            <img src={santa.url} srcSet={`${santaSmall.url} 640w, ${santa.url} 1280w`} sizes="(min-width: 1024px) 540px, calc(100vw - 32px)" decoding="async" alt="Papai Noel escrevendo uma carta à luz de velas" width={1280} height={960} loading="lazy" className="aspect-[4/3] w-full rounded-3xl border border-gold/20 object-cover shadow-xl" />
            <figcaption className="mt-2 text-center text-sm text-cream/70">Imagem ilustrativa.</figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionLabel>Como funciona</SectionLabel>
        <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">Da compra ao Natal em família: <span className="text-gold">3 passos.</span></h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="rounded-2xl border border-gold/20 bg-cream/[0.04] p-6">
              <span className="font-serif text-4xl font-bold text-gold/80">{s.n}</span>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/85">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="oferta" className="px-5 py-16">
        <div className="offer-panel relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-gold/40 px-6 py-10 text-center sm:px-12">
          <SectionLabel>Especial de Natal</SectionLabel>
          <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">Leve as cartinhas para <span className="text-gold">o seu Natal.</span></h2>
          <p className="mt-4 text-cream/85">{PRODUCT_NAME} • Produto digital</p>
          <div className="mt-6"><Price /></div>
          <div className="mt-6"><BuyButton size="xl" className="w-full">Quero garantir minha cartinha</BuyButton></div>
          <p className="mt-4 text-sm text-cream/85">Pagamento pela Ticto. Acesso conforme as instruções do produtor após a confirmação do pagamento.</p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16">
        <div className="flex justify-center"><SectionLabel>Dúvidas</SectionLabel></div>
        <h2 className="mt-4 text-center font-serif text-3xl font-bold sm:text-4xl">Perguntas frequentes</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-gold/20 bg-cream/[0.04] px-6 py-5 open:bg-cream/[0.07]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {f.q}<span aria-hidden className="shrink-0 text-2xl text-gold transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-cream/85">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <div data-testid="mobile-checkout" className="mobile-checkout" hidden={!showSticky}>
        <Price compact />
        <BuyButton className="mt-2 w-full">Quero garantir minha cartinha</BuyButton>
      </div>
      <footer className="border-t border-gold/15 px-5 py-8 text-center text-xs text-cream/70">© {new Date().getFullYear()} {PRODUCT_NAME}. Pagamento processado pela Ticto.</footer>
    </main>
  );
}
