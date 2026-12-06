import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight, Clock, Coffee, Instagram, MapPin, MessageCircle, Moon } from "lucide-react";
import logo from "@/assets/logo_coffee_transparent.png";
import logoEscuro from "@/assets/logo_coffee_dark_mode.png";
import heroVideo from "@/assets/coffee_hero_cfee_mug.mp4";
import heroPoster from "@/assets/coffee_hero_poster.jpg";
import { Marca } from "@/components/Marca";

const INSTAGRAM_URL = "https://instagram.com/ccanecaffee.oficial";
const INSTAGRAM_USER = "@ccanecaffee.oficial";
const WHATSAPP_URL = "https://wa.me/5511972008449";

const foto = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

// Cada foto é pedida em 3 tamanhos e o navegador baixa só o que cabe na tela (celular não baixa a de 1200 px).
const fotoProps = (id: string, sizes: string) => ({
  src: foto(id, 800),
  srcSet: [480, 800, 1200].map((w) => `${foto(id, w)} ${w}w`).join(", "),
  sizes,
  loading: "lazy" as const,
  decoding: "async" as const,
});

const TAM_BLOCO = "(min-width: 1152px) 560px, (min-width: 768px) 46vw, 100vw";
const TAM_GALERIA = "(min-width: 1152px) 368px, (min-width: 768px) 31vw, 100vw";
const TAM_LOCAL = "(min-width: 1152px) 520px, (min-width: 768px) 44vw, 100vw";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Coffee | Café da manhã e brunch em Santo André, SP" },
      { name: "description", content: "Café especial, brunch e torra artesanal em Santo André, São Paulo. Peça pelo WhatsApp e retire sem fila." },
      { property: "og:title", content: "Coffee | Café da manhã e brunch em Santo André" },
      { property: "og:description", content: "Café especial, brunch e torra artesanal em Santo André, São Paulo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#3B2219" },
    ],
  }),
});

const blocos = [
  { id: "do-grao-a-xicara", inverso: true, titulo: <>Do grão <span className="text-accent">à xícara</span>, tudo acontece aqui!</>, img: "1497935586351-b67a49e012bf", alt: "Espresso com grãos e café moído sobre tábua de madeira", textos: [<>O <Marca /> é uma empresa especializada em café de alta qualidade, cafeteria, torrefação e moagem artesanal, criada para proporcionar uma experiência completa ao consumidor.</>] },
  { id: "essencia-da-marca", titulo: <>O que é o <Marca /></>, img: "1447933601403-0c6688de566e", alt: "Grãos de café torrados", textos: [<>A marca nasceu com a proposta de aproximar as pessoas do verdadeiro café especial, valorizando a origem dos grãos, a torra adequada, a moagem correta, o preparo preciso, o atendimento humanizado, um ambiente acolhedor e a construção de relacionamentos duradouros com seus clientes.</>, <>Mais do que vender café, o <Marca /> oferece uma experiência sensorial que desperta memórias, promove encontros e cria vínculos emocionais. Do primeiro grão escolhido ao sorriso de quem atende, cada detalhe conta — e é isso que transforma uma simples pausa para o café em uma verdadeira experiência <Marca />.</>] },
  { inverso: true, titulo: "A história da marca", img: "1442512595331-e89e73853f31", alt: "Café coado sendo preparado no balcão", textos: [<>Inspirada pela tradição familiar, pelo respeito ao café brasileiro e pelo apoio aos pequenos produtores, o <Marca /> une a história cafeeira do nosso país ao trabalho dos nossos antepassados, que nos dias atuais remete a momentos de afetividade, símbolo de cuidado e acolhimento.</>, <>Ao harmonizar a essência do preparo artesanal com a eficiência da tecnologia, unimos tradição e inovação sem perder nossas raízes.</>], citacao: "Nosso propósito: transformar cada café em uma experiência memorável, oferecendo produtos de excelência, atendimento humanizado e ambientes pensados para o seu bem-estar e para a celebração da cultura do café." },
  { titulo: "Nosso propósito e missão", textos: [<>Existimos para transformar o momento do café em uma experiência memorável. Nossa missão é oferecer cafés e alimentos de alta qualidade, preparados com rigor técnico, hospitalidade e conforto, promovendo o desenvolvimento sustentável de franqueados, colaboradores, fornecedores e da comunidade.</>] },
  { titulo: "Nossos valores", img: "1511920170033-f8396924c348", alt: "Canecas de cappuccino sobre mesa de madeira entre plantas", textos: [<>Nossas ações e decisões são guiadas diariamente pela busca constante por qualidade e excelência, aprimorando continuamente nossos processos, e pela prática da ética e do respeito através de ações transparentes, honestas e que valorizam todas as pessoas.</>, <>Além disso, pautamos nossa atuação na hospitalidade ao receber cada cliente como um convidado especial, no equilíbrio entre padronização e inovação, e no compromisso com a sustentabilidade por meio de práticas responsáveis nos âmbitos ambiental, social e econômico.</>] },
  { inverso: true, titulo: "Filosofia da empresa", img: "1554118811-1e0d58224f24", alt: "Salão de cafeteria com mesas de madeira e ambiente acolhedor", textos: [<>O <Marca /> acredita que o sucesso de uma cafeteria vai muito além do café servido, sendo construído pela união de fatores como atendimento cordial, ambiente agradável, limpeza impecável, organização, qualidade constante, agilidade, respeito ao cliente e elevado conhecimento técnico de toda a equipe.</>] },
];

const beneficios = [
  { Icone: Coffee, t: "Café servido na hora", d: "Do coado da casa ao cappuccino, cada xícara sai na hora do pedido." },
  { Icone: Moon, t: "Brunch de manhã inteira", d: "Ovos, pães e doces no mesmo cardápio, pra manhã render do jeito certo." },
  { Icone: Calendar, t: "Faça sua reserva", d: "Para encontros com amigos e aniversário (consulte nossa disponibilidade)." },
  { Icone: MapPin, t: "No coração de Santo André", d: "Pertinho de quem mora e trabalha na região, fácil de chegar a pé ou de bike." },
];

const cardapio = [
  { Icone: Coffee, t: "Cafés", itens: ["Coado da casa", "Cappuccino", "Latte"] },
  { Icone: Moon, t: "Brunch", itens: ["Salgado assado", "Pão de queijo", "Waffle"] },
  { Icone: Clock, t: "Doces", itens: ["Bolo do dia", "Brownie", "Torta de banana"] },
];

const galeria = [
  { id: "1509042239860-f550ce710b93", alt: "Café moído, grãos e espresso em porta-filtros" },
  { id: "1514432324607-a09d9b4aefdd", alt: "Caneca de café coado vista de cima sobre mesa de madeira" },
  { id: "1461023058943-07fcbe16d735", alt: "Café gelado com leite e calda de caramelo" },
];

const avaliacoes: ReadonlyArray<readonly [string, string]> = [
  ["Vanessa", "Já fui umas 3 vezes. Ambiente lindo, cafés ótimos e a torta de frango é imperdível."],
  ["Rogério", "Atendimento excelente, preços justos e um menu bem diversificado."],
  ["Célia", "Café maravilhoso! Waffle de pão de queijo, pain au chocolat e o frapê de pistache são incríveis."],
  ["Ednei", "Tivemos uma verdadeira aula sobre cafés. Torra própria e dá pra levar o café moído ou em grãos."],
  ["Juliana Alves", "Cafés moídos na hora e muitas opções de bolos, tortas e salgados."],
  ["Adriana Muniz", "Os grãos expostos em latões, o aroma do café e o ambiente acolhedor encantam."],
  ["Cristiane", "Bolo de maçã com castanhas e expresso tônica perfeitos, além do ótimo atendimento."],
  ["Luísa", "Recomendo o frapê de pistache! Ambiente aconchegante e familiar."],
];

function Titulo({ children, apoio }: { children: string | number | boolean | Iterable<React.ReactNode> | null | undefined; apoio?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center md:mb-12">
      <h2 className="font-display text-3xl md:text-4xl">{children}</h2>
      {apoio && <p className="mt-3 text-muted-foreground">{apoio}</p>}
    </div>
  );
}

function Index() {
  const trilho = useRef<HTMLDivElement>(null);
  const rolar = (dir: number) => trilho.current?.scrollBy({ left: dir * 340, behavior: "smooth" });

  // Quem pediu menos movimento ou economia de dados vê só o poster.
  const [semMovimento, setSemMovimento] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const conexao = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduzMovimento || conexao?.saveData) setSemMovimento(true);
  }, []);

  // Toca sozinho em Android, iOS e PC. Sai da tela: pausa. Volta: retoma de onde parou
  // (nunca mexe no currentTime, então o começo do vídeo fica intacto).
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    if (semMovimento) {
      video.pause();
      return undefined;
    }

    // iOS e Android só deixam tocar sozinho se estiver mudo. O React nem sempre escreve "muted" no HTML.
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    // Começa como "na tela": o hero é a primeira coisa da página, então o começo do vídeo nunca é cortado.
    let naTela = true;
    const tocar = () => {
      if (!naTela || !video.paused) return;
      void video.play().catch(() => {
        video.pause();
      });
    };
    tocar();

    // Pausa quando sai da área visível e retoma quando volta à tela.
    const observador = new IntersectionObserver(
      ([entrada]) => {
        naTela = Boolean(entrada?.isIntersecting);
        if (naTela) tocar();
        else video.pause();
      },
      { threshold: 0.1 },
    );
    observador.observe(video);

    // Terminou de carregar, ou voltou para a aba/app: tenta de novo.
    const aoVoltar = () => {
      if (document.visibilityState === "visible") tocar();
    };
    video.addEventListener("canplay", tocar);
    document.addEventListener("visibilitychange", aoVoltar);

    // Plano B: se o aparelho bloqueou (ex.: iPhone em Modo de Pouca Energia), o primeiro toque libera.
    const gestos = ["touchend", "pointerdown", "click", "keydown"] as const;
    const limparGestos = () => gestos.forEach((g) => window.removeEventListener(g, liberar));
    function liberar() {
      tocar();
      limparGestos();
    }
    gestos.forEach((g) => window.addEventListener(g, liberar, { passive: true }));

    return () => {
      observador.disconnect();
      video.removeEventListener("canplay", tocar);
      document.removeEventListener("visibilitychange", aoVoltar);
      limparGestos();
    };
  }, [semMovimento]);

  return (
    <div className="bg-background font-sans text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
          <a href="#inicio" aria-label="C(caneca)ffee, ir para o início" className="shrink-0">
            <img src={logo} alt="C(caneca)ffee" className="h-10 w-auto md:h-12" width={400} height={118} fetchPriority="high" />
          </a>
          <nav className="hidden gap-7 text-base font-medium lg:flex xl:gap-9 xl:text-lg" aria-label="Seções do site">
            <a href="#essencia-da-marca" className="hover:text-accent">Sobre a marca</a>
            <a href="#cardapio" className="hover:text-accent">Cardápio</a>
            <a href="#avaliacoes" className="hover:text-accent">Avaliações</a>
            <a href="#horarios" className="hover:text-accent">Horários</a>
            <a href="#local" className="hover:text-accent">Como chegar</a>
          </nav>
          <div className="flex shrink-0 items-center gap-2.5">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${INSTAGRAM_USER}`} className="rounded-full border border-border p-2.5 hover:bg-muted">
              <Instagram className="size-6" />
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 sm:px-5 sm:text-base">
              <MessageCircle className="size-5 sm:size-6" /> WhatsApp
            </a>
          </div>
        </div>
      </header>

      <main>
        <section id="inicio" className="relative flex flex-col overflow-hidden bg-hero text-foreground lg:min-h-[85vh] lg:flex-row lg:items-center">
          <div className="relative aspect-video w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[55%]">
            <video
              ref={videoRef}
              src={semMovimento ? undefined : heroVideo}
              poster={heroPoster}
              muted
              loop
              playsInline
              preload="auto"
              controls={false}
              disablePictureInPicture
              disableRemotePlayback
              aria-hidden="true"
              tabIndex={-1}
              className="size-full object-cover object-center"
              width={1280}
              height={720}
            />
            <div aria-hidden="true" className="hero-fade pointer-events-none absolute inset-0" />
          </div>
          <div className="relative mx-auto w-full max-w-6xl px-5 py-10 text-center sm:py-14 lg:py-28 lg:text-left">
            <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-md xl:max-w-lg">
              <span className="text-sm font-medium uppercase tracking-widest">Essência da marca</span>
              <h1 className="mt-5 font-display text-4xl leading-tight md:text-5xl xl:text-6xl">O <Marca />: tradição, cuidado e café de verdade</h1>
              <div className="mt-9 flex flex-wrap justify-center gap-4 lg:mt-10 lg:justify-start">
                <a href="#cardapio" className="rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground hover:opacity-90">Ver o cardápio</a>
                <a href="#local" className="rounded-full border border-foreground/60 px-6 py-3 font-medium hover:bg-foreground/10">Como chegar</a>
              </div>
              <p className="mt-6 text-sm opacity-80">Venha viver essa experiência de perto, em Santo André, São Paulo.</p>
            </div>
          </div>
        </section>

        {blocos.map((b, i) => (
          <section key={b.id} id={b.id} className={`py-14 md:py-20 ${i % 2 === 1 ? "bg-muted" : ""}`}>
            <div className={`mx-auto grid items-center gap-8 px-5 md:gap-10 ${b.img ? "max-w-6xl md:grid-cols-2" : "max-w-3xl text-center"}`}>
              {b.img && (
                <div className={`overflow-hidden rounded-2xl shadow-lg ${b.inverso ? "md:order-2" : ""}`}>
                  <img {...fotoProps(b.img, TAM_BLOCO)} alt={b.alt ?? ""} className="aspect-4/3 w-full object-cover" />
                </div>
              )}

              <div>
                <h2 className="font-display text-3xl md:text-4xl">{b.titulo}</h2>
                {b.textos.map((t, j) => <p key={j} className="mt-4 leading-relaxed text-muted-foreground">{t}</p>)}
                {b.citacao && <blockquote className="mt-6 border-l-4 border-accent pl-4 italic">{b.citacao}</blockquote>}
              </div>
            </div>
          </section>
        ))}
        <section id="beneficios" className="py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <Titulo apoio="Um café de bairro pra chamar de seu, aberto pra manhã de todo dia.">Por que passar no <Marca /></Titulo>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {beneficios.map(({ Icone, t, d }, idx) => (
                <article key={idx} className="rounded-2xl border border-border bg-card p-6">
                  <span className="inline-flex rounded-full bg-secondary p-3 text-primary"><Icone className="size-6" /></span>
                  <h3 className="mt-4 text-lg font-bold">{t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="cardapio" className="bg-espresso py-14 text-crema md:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <Titulo apoio="Uma amostra do balcão.">Destaques do cardápio</Titulo>
            <div className="grid gap-8 md:grid-cols-3">
              {cardapio.map(({ Icone, t, itens }) => (
                <div key={t} className="rounded-2xl border border-crema/20 p-6">
                  <h3 className="flex items-center gap-2 font-display text-2xl"><Icone className="size-5" /> {t}</h3>
                  <ul className="mt-4 space-y-3">
                    {itens.map((it) => (
                      <li key={it} className="flex items-end gap-2">
                        <span>{it}</span><span className="mb-1 flex-1 border-b border-dotted border-crema/40" aria-hidden="true" /><span>[R$]</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="galeria" className="py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <Titulo apoio="Doces feitos no dia, chás selecionados, bebidas especiais e café moído na hora.">O café por dentro</Titulo>
            <div className="grid gap-6 md:grid-cols-3">
              {galeria.map((g) => (
                <div key={g.id} className="overflow-hidden rounded-2xl"><img {...fotoProps(g.id, TAM_GALERIA)} alt={g.alt} className="aspect-4/5 w-full object-cover" /></div>
              ))}
            </div>
          </div>
        </section>

        <section id="avaliacoes" className="bg-muted py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <Titulo>Avaliações de quem já veio</Titulo>
            <div className="mb-8 flex items-center justify-center gap-4">
              <span className="font-display text-5xl">4,7</span>
              <div><div className="text-accent" aria-hidden="true">★★★★★</div><span className="text-sm text-muted-foreground">com base em avaliações no Google</span></div>
            </div>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => rolar(-1)} aria-label="Ver avaliação anterior" className="hidden shrink-0 rounded-full border border-border bg-card p-2 sm:block"><ChevronLeft className="size-5" /></button>
              <div ref={trilho} tabIndex={0} aria-label="Avaliações de clientes no Google" className="flex snap-x gap-4 overflow-x-auto pb-2">
                {avaliacoes.map(([nome, texto]) => (
                  <figure key={nome} className="w-80 shrink-0 snap-start rounded-2xl bg-card p-6 shadow-sm">
                    <div className="text-accent" aria-label="5 estrelas">★★★★★</div>
                    <blockquote className="mt-3 text-sm leading-relaxed">“{texto}”</blockquote>
                    <figcaption className="mt-4 text-sm font-bold">{nome}</figcaption>
                  </figure>
                ))}
              </div>
              <button type="button" onClick={() => rolar(1)} aria-label="Ver próxima avaliação" className="hidden shrink-0 rounded-full border border-border bg-card p-2 sm:block"><ChevronRight className="size-5" /></button>
            </div>
          </div>
        </section>

        <section id="horarios" className="py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <Titulo>Horários e como chegar</Titulo>
            <div className="grid gap-8 md:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="flex items-center gap-2 font-display text-2xl"><Clock className="size-5" /> Horários</h3>
                <ul className="mt-4 divide-y divide-border">
                  {[["Segunda a sexta", "08:00 às 19:00"], ["Sábado", "10:00 às 19:00"], ["Domingo e feriados", "14:00 às 18:00"]].map(([d, h]) => (
                    <li key={d} className="flex justify-between py-3"><span>{d}</span><span className="font-medium">{h}</span></li>
                  ))}
                </ul>
                <div className="mt-6">
                  <h4 className="font-bold">Siga o <Marca /></h4>
                  <p className="mt-2 text-sm text-muted-foreground">Acompanhe nossos bastidores, novidades do cardápio e momentos especiais no Instagram, ou chame no WhatsApp para tirar dúvidas.</p>
                  <ul className="mt-4 space-y-2">
                    <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent"><Instagram className="size-5" /> {INSTAGRAM_USER}</a></li>
                    <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent"><MessageCircle className="size-5" /> (11) 97200-8449</a></li>
                  </ul>
                </div>
              </div>
              <div id="local" className="rounded-2xl border border-border bg-card p-6">
                <h3 className="flex items-center gap-2 font-display text-2xl"><MapPin className="size-5" /> Como chegar</h3>
                <div className="mt-4 overflow-hidden rounded-xl"><img {...fotoProps("1453614512568-c4024d13c247", TAM_LOCAL)} alt="Balcão da cafeteria C(caneca)ffee" className="aspect-video w-full object-cover" /></div>
                <p className="mt-4">Rua Ibiapava, bairro Paraíso, Santo André – SP</p>
                <a className="mt-2 inline-block font-medium text-accent underline" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=Rua%20Ibiapava%2C%20Para%C3%ADso%2C%20Santo%20Andr%C3%A9%20-%20SP">Abrir no Google Maps</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-espresso py-12 text-crema">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 text-center">
          <img src={logoEscuro} alt="C(caneca)ffee" loading="lazy" decoding="async" width={400} height={118} className="h-14 w-auto rounded-lg" />
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:opacity-80"><Instagram className="size-5" /> {INSTAGRAM_USER}</a>
          <p className="text-sm opacity-70">Desenvolvido por: <a href="https://suelenfbportifolio.vercel.app/" target="_blank" rel="noopener noreferrer" className="underline">Suelen Bueno</a></p>
        </div>
      </footer>
    </div>
  );
}