import { CheckCircle2, ShieldCheck, Leaf, TrendingUp, BookOpen, MessageCircle, Star, Clock, Zap, AlertTriangle, Users, Timer, Eye, Lock } from "lucide-react";
import heroImg from "@/assets/hero-moringa.jpg";
import kitImg from "@/assets/Ebook-removebg-preview.png";
import { useEffect, useState } from "react";

const CTA_LINK = "https://pay.cakto.com.br/fva3wjt_492715";

const LiveCounter = () => {
  const [count, setCount] = useState(47);
  useEffect(() => {
    const interval = setInterval(() => {
      setCount((c) => c + Math.floor(Math.random() * 3));
    }, 12000);
    return () => clearInterval(interval);
  }, []);
  return (
    <span className="inline-flex items-center gap-1.5 bg-destructive/20 text-destructive px-3 py-1 rounded-full text-xs font-semibold animate-pulse">
      <Eye size={14} /> {count} pessoas vendo agora
    </span>
  );
};

const CtaButton = ({ variant = "primary", large = false }: { variant?: "primary" | "accent"; large?: boolean }) => (
  <div className="flex flex-col items-center gap-3">
    <a
      href={CTA_LINK}
      className={`${variant === "accent" ? "cta-button-accent" : "cta-button"} animate-pulse-cta ${large ? "text-2xl md:text-3xl px-10 py-6" : ""}`}
    >
      👉 QUERO COMEÇAR AGORA POR R$9,90
    </a>
    <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
      <span className="microcopy"><CheckCircle2 size={16} /> Acesso em 2 minutos</span>
      <span className="microcopy"><Lock size={16} /> Pagamento 100% seguro</span>
      <span className="microcopy"><CheckCircle2 size={16} /> Não precisa saber nada</span>
    </div>
    <LiveCounter />
  </div>
);

const HeroSection = () => (
  <section className="relative overflow-hidden">
    <div className="absolute inset-0">
      <img src={heroImg} alt="Plantação de moringa" width={1280} height={720} className="w-full h-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />
    </div>
    <div className="section-container relative z-10 text-center flex flex-col items-center gap-6 pt-16 md:pt-24">
      <span className="inline-block bg-destructive/20 text-destructive px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider animate-pulse">
        🔥 ÚLTIMAS VAGAS — Preço Vai Subir em Breve
      </span>
      <h1 className="text-4xl sm:text-5xl md:text-7xl leading-[1.05] text-gradient-gold max-w-3xl">
        Produtores Estão Lucrando Com Moringa — E Você Ainda Não Começou?
      </h1>
      <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
        Descubra o método que <span className="highlight-text">centenas de produtores</span> já usam para gerar renda extra com <span className="highlight-text">menos de 1 hectare</span>. Enquanto você lê isso, alguém está começando.
      </p>
      <img
        src={kitImg}
        alt="Kit Inicial de Moringa - Ebooks e guias"
        width={400}
        height={400}
        className="rounded-2xl border-2 border-primary/30 shadow-cta max-w-xs md:max-w-sm"
        loading="lazy"
      />
      <CtaButton />
      <p className="text-xs text-muted-foreground/60 max-w-md">
        ⚠️ Essa oferta não vai ficar disponível para sempre. São apenas R$9,90 — menos que um saco de sal mineral.
      </p>
    </div>
  </section>
);

const PainSection = () => (
  <section className="section-darker">
    <div className="section-container text-center flex flex-col items-center gap-6">
      <h2 className="text-3xl md:text-5xl text-gradient-gold">Isso aqui é com você?</h2>
      <div className="max-w-2xl text-left flex flex-col gap-4 text-muted-foreground text-lg">
        <p>😔 Você trabalha de sol a sol, mas no fim do mês o dinheiro some?</p>
        <p>😔 Já viu vizinho ganhando com cultura diferente e pensou <span className="highlight-text">"por que eu não?"</span></p>
        <p>😔 Tem um pedaço de terra que não produz nada e fica ali parado?</p>
        <p>😔 Tem medo de investir e perder? (Calma, são só R$9,90 — o risco é ZERO)</p>
        <p>😔 Sente que o mercado tá passando por cima e você ficando pra trás?</p>
      </div>
      <div className="bg-primary/10 border border-primary/30 rounded-xl p-5 max-w-xl">
        <p className="text-foreground text-xl font-bold">
          ⚡ A cada dia que você espera, outro produtor já começou e está <span className="highlight-text">na sua frente</span>.
        </p>
      </div>
    </div>
  </section>
);

const SolutionSection = () => {
  const benefits = [
    { icon: <Leaf size={24} className="text-agro-green-light shrink-0 mt-1" />, title: "Cresce em qualquer canto", desc: "A moringa se adapta a seca, calor e solo fraco. Perfeita pro Brasil." },
    { icon: <TrendingUp size={24} className="text-primary shrink-0 mt-1" />, title: "Renda extra real", desc: "Folhas, sementes e óleo vendem rápido. O mercado não para de crescer." },
    { icon: <Zap size={24} className="text-accent shrink-0 mt-1" />, title: "Corta custo com ração", desc: "Use como alimento de gado, aves e suínos. Produtor esperto economiza aqui." },
    { icon: <BookOpen size={24} className="text-agro-gold shrink-0 mt-1" />, title: "Começa sem saber nada", desc: "O kit te pega pela mão. Sem enrolação, sem termo difícil." },
  ];

  return (
    <section className="section-dark">
      <div className="section-container flex flex-col items-center gap-8">
        <h2 className="text-3xl md:text-5xl text-gradient-gold text-center">
          Isso Aqui Já Mudou a Vida de Produtores Como Você
        </h2>
        <p className="text-muted-foreground text-lg text-center max-w-2xl">
          O <span className="highlight-text">Kit Inicial de Moringa</span> é o caminho mais curto entre onde você tá e onde quer chegar. Simples, direto e sem enrolação.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 w-full max-w-2xl">
          {benefits.map((b) => (
            <div key={b.title} className="benefit-card">
              {b.icon}
              <div>
                <h3 className="font-semibold text-foreground font-body text-base">{b.title}</h3>
                <p className="text-sm text-muted-foreground">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground/70 text-center max-w-md">
          💡 Você não precisa de trator, não precisa de experiência, não precisa de muito dinheiro. Só precisa de vontade.
        </p>
      </div>
    </section>
  );
};

const OfferSection = () => {
  const items = [
    { name: "📘 Ebook Plantando Moringa", price: "R$47,00" },
    { name: "📗 Guia Completo de Cultivo", price: "R$37,00" },
    { name: "📕 Método de Silagem com Moringa", price: "R$27,00" },
    { name: "📙 Inoculante Explicado (passo a passo)", price: "R$20,60" },
    { name: "💬 Suporte via WhatsApp (acesso direto)", price: "R$10,00" },
  ];

  return (
    <section id="comprar" className="section-darker">
      <div className="section-container flex flex-col items-center gap-8">
        <h2 className="text-3xl md:text-5xl text-gradient-gold text-center">
          Olha Tudo Que Você Leva Por Menos Que Um Almoço
        </h2>
        <div className="bg-card border-2 border-primary/40 rounded-2xl p-6 md:p-10 max-w-lg w-full relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-destructive text-destructive-foreground text-xs font-bold px-4 py-1.5 rounded-bl-xl">
            🔥 93% OFF
          </div>
          <div className="flex flex-col gap-3 mb-8">
            {items.map((item) => (
              <div key={item.name} className="flex justify-between items-center border-b border-border pb-2">
                <span className="text-foreground font-medium">{item.name}</span>
                <span className="price-old">{item.price}</span>
              </div>
            ))}
          </div>
          <div className="text-center flex flex-col gap-2 mb-6">
            <span className="price-old text-xl">De R$141,60</span>
            <div className="price-new">R$9,90</div>
            <span className="text-accent font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-1">
              <Timer size={14} /> Preço válido só enquanto durar esta campanha
            </span>
          </div>
          <CtaButton variant="accent" />
          <div className="mt-4 flex flex-col items-center gap-1">
            <p className="text-xs text-muted-foreground/70">🔒 Seus dados estão protegidos • Pode pagar no PIX, cartão ou boleto</p>
            <p className="text-xs text-muted-foreground/70">📱 Funciona no celular • Acesso vitalício</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const AuthoritySection = () => (
  <section className="section-dark">
    <div className="section-container flex flex-col items-center gap-6 text-center">
      <h2 className="text-3xl md:text-5xl text-gradient-gold">Por Que Milhares Já Confiaram?</h2>
      <div className="grid sm:grid-cols-3 gap-4 max-w-2xl w-full">
        {[
          { icon: <ShieldCheck size={32} className="text-agro-green-light" />, text: "Material baseado em pesquisa real, testada no campo brasileiro" },
          { icon: <Users size={32} className="text-primary" />, text: "Mais de 800 produtores já baixaram e estão aplicando" },
          { icon: <Star size={32} className="text-agro-gold" />, text: "Nota média de 4.8 ★ entre quem comprou" },
        ].map((item) => (
          <div key={item.text} className="flex flex-col items-center gap-3 bg-card rounded-xl p-6 border border-border">
            {item.icon}
            <p className="text-sm text-muted-foreground">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const TestimonialsSection = () => {
  const testimonials = [
    { name: "Seu Carlos — MG", text: "Achei que era golpe por R$9,90. Comprei desconfiado. Hoje já tô no segundo plantio e o gado come que é uma beleza.", time: "comprou há 3 meses" },
    { name: "Dona Maria — GO", text: "Meu marido falou que era besteira. Agora ele que cuida da moringa todo dia. Já economizamos na ração.", time: "comprou há 45 dias" },
    { name: "João Pedro — MT", text: "Comecei num cantinho de 500m². Hoje já vendo folha seca e tô pensando em ampliar. Melhor investimento que fiz.", time: "comprou há 2 meses" },
    { name: "Zé Antônio — BA", text: "Nem sabia o que era moringa. O material explica tudo mastigadinho. Qualquer um consegue.", time: "comprou há 1 mês" },
  ];

  return (
    <section className="section-darker">
      <div className="section-container flex flex-col items-center gap-8">
        <h2 className="text-3xl md:text-5xl text-gradient-gold text-center">Produtor Que Já Começou Fala Assim:</h2>
        <div className="grid sm:grid-cols-2 gap-4 max-w-3xl w-full">
          {testimonials.map((t) => (
            <div key={t.name} className="testimonial-card flex flex-col gap-3">
              <div className="flex gap-1">{[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-primary text-primary" />)}</div>
              <p className="text-sm text-muted-foreground italic">"{t.text}"</p>
              <div className="flex justify-between items-center">
                <p className="text-sm font-semibold text-foreground">— {t.name}</p>
                <span className="text-[10px] text-muted-foreground/60">{t.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ObjectionsSection = () => {
  const faqs = [
    { q: "Nunca plantei moringa, vou dar conta?", a: "Com certeza. O material foi feito pra quem nunca viu uma semente de moringa na vida. É passo a passo, com linguagem simples. Se você sabe plantar milho, sabe plantar moringa." },
    { q: "Funciona na minha região?", a: "A moringa cresce do Nordeste ao Sul. Ela ama calor e aguenta seca. Se na sua terra cresce mato, cresce moringa." },
    { q: "R$9,90 é bom demais... tem pegadinha?", a: "Zero pegadinha. Não é assinatura, não cobra nada depois. Você paga uma vez e o material é seu pra sempre. Se não gostar, devolve o dinheiro em 7 dias." },
    { q: "Preciso de muita terra?", a: "Não. Dá pra começar com 200m² no quintal. Muitos produtores começaram assim e foram crescendo." },
    { q: "Preciso comprar equipamento caro?", a: "Não. Moringa não precisa de trator nem irrigação cara. Enxada, terra e vontade já resolve." },
    { q: "E se eu não gostar?", a: "Pede o dinheiro de volta. Simples assim. 7 dias de garantia, sem pergunta nenhuma." },
  ];

  return (
    <section className="section-dark">
      <div className="section-container flex flex-col items-center gap-8">
        <h2 className="text-3xl md:text-5xl text-gradient-gold text-center">Tá Na Dúvida? Lê Aqui Primeiro:</h2>
        <div className="flex flex-col gap-4 max-w-2xl w-full">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-card border border-border rounded-xl p-5">
              <h3 className="font-body font-semibold text-foreground mb-2">❓ {faq.q}</h3>
              <p className="text-sm text-muted-foreground">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const UrgencySection = () => (
  <section className="bg-gradient-to-br from-agro-green to-agro-dark">
    <div className="section-container text-center flex flex-col items-center gap-6">
      <div className="bg-destructive/20 rounded-full px-6 py-2 inline-flex items-center gap-2">
        <AlertTriangle size={20} className="text-destructive" />
        <span className="text-destructive font-bold text-sm uppercase">Atenção — leia antes que saia</span>
      </div>
      <h2 className="text-3xl md:text-5xl text-gradient-gold">Amanhã Pode Ser Tarde Demais</h2>
      <p className="text-muted-foreground text-lg max-w-xl">
        Esse valor de <span className="highlight-text">R$9,90</span> é um teste. Estamos validando o interesse e quando a meta for batida, o preço volta pra <span className="line-through text-muted-foreground/50">R$141,60</span>. Não vai ter aviso.
      </p>
      <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-agro-green-light" /> Sem mensalidade</span>
        <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-agro-green-light" /> Sem pegadinha</span>
        <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-agro-green-light" /> Acesso vitalício</span>
      </div>
      <CtaButton />
    </div>
  </section>
);

const GuaranteeSection = () => (
  <section className="section-darker">
    <div className="section-container text-center flex flex-col items-center gap-6">
      <ShieldCheck size={56} className="text-agro-green-light" />
      <h2 className="text-3xl md:text-5xl text-gradient-gold">O Risco É TODO Nosso — Não Seu</h2>
      <p className="text-muted-foreground text-lg max-w-xl">
        Você tem <span className="highlight-text">7 dias</span> pra ler tudo, aplicar e decidir. Se achar que não valeu nem os R$9,90, basta mandar uma mensagem e devolvemos cada centavo. <span className="highlight-text">Sem pergunta. Sem burocracia. Sem estresse.</span>
      </p>
      <p className="text-xs text-muted-foreground/60 max-w-md">
        Ou seja: você literalmente não tem nada a perder. O único risco é ficar de fora e continuar do mesmo jeito.
      </p>
    </div>
  </section>
);

const FinalCtaSection = () => (
  <section className="section-dark">
    <div className="section-container text-center flex flex-col items-center gap-6 pb-20">
      <h2 className="text-3xl md:text-5xl text-gradient-gold max-w-2xl">
        Daqui a 30 Dias Você Pode Estar Colhendo — Ou Pode Estar No Mesmo Lugar.
      </h2>
      <p className="text-muted-foreground text-lg max-w-xl">
        A diferença entre quem produz e quem fica parado é <span className="highlight-text">uma decisão simples</span>. E ela custa menos que um café com pão na cidade.
      </p>
      <CtaButton variant="accent" large />
      <p className="text-xs text-muted-foreground">🔒 Pagamento seguro • ⚡ Acesso imediato • ✅ Garantia de 7 dias • 📱 Funciona no celular</p>
    </div>
  </section>
);

const Index = () => (
  <main className="min-h-screen">
    <HeroSection />
    <PainSection />
    <SolutionSection />
    <OfferSection />
    <AuthoritySection />
    <TestimonialsSection />
    <ObjectionsSection />
    <UrgencySection />
    <GuaranteeSection />
    <FinalCtaSection />
  </main>
);

export default Index;
