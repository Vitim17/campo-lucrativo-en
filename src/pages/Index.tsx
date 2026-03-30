import { CheckCircle2, ShieldCheck, Leaf, TrendingUp, BookOpen, Star, Timer, Eye, Lock, Zap, AlertTriangle, Users } from "lucide-react";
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
      <Eye size={14} /> {count} people viewing now
    </span>
  );
};

const CtaButton = ({ variant = "primary", large = false }: { variant?: "primary" | "accent"; large?: boolean }) => (
  <div className="flex flex-col items-center gap-3">
    <a
      href={CTA_LINK}
      className={`${variant === "accent" ? "cta-button-accent" : "cta-button"} animate-pulse-cta ${large ? "text-2xl md:text-3xl px-10 py-6" : ""}`}
    >
      👉 I WANT TO START NOW FOR R$9.90
    </a>
    <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
      <span className="microcopy"><CheckCircle2 size={16} /> Access in 2 minutes</span>
      <span className="microcopy"><Lock size={16} /> 100% secure payment</span>
      <span className="microcopy"><CheckCircle2 size={16} /> No prior knowledge needed</span>
    </div>
    <LiveCounter />
  </div>
);

const HeroSection = () => (
  <section className="relative overflow-hidden">
    <div className="absolute inset-0">
      <img src={heroImg} alt="Moringa plantation" width={1280} height={720} className="w-full h-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />
    </div>
    <div className="section-container relative z-10 text-center flex flex-col items-center gap-6 pt-16 md:pt-24">
      <span className="inline-block bg-destructive/20 text-destructive px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider animate-pulse">
        🔥 LAST SPOTS - Price Increasing Soon
      </span>
      <h1 className="text-4xl sm:text-5xl md:text-7xl leading-[1.05] text-gradient-gold max-w-3xl">
        Producers Are Profiting from Moringa - Have You Started Yet?
      </h1>
      <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
        Discover the method that <span className="highlight-text">hundreds of producers</span> already use to generate extra income with <span className="highlight-text">less than 1 hectare</span>. While you read this, someone else is getting started.
      </p>
      <img
        src={kitImg}
        alt="Moringa Starter Kit - Ebooks and guides"
        width={400}
        height={400}
        className="rounded-2xl border-2 border-primary/30 shadow-cta max-w-xs md:max-w-sm"
        loading="lazy"
      />
      <CtaButton />
      <p className="text-xs text-muted-foreground/60 max-w-md">
        ⚠️ This offer will not stay available forever. It is only R$9.90 - less than a bag of mineral salt.
      </p>
    </div>
  </section>
);

const PainSection = () => (
  <section className="section-darker">
    <div className="section-container text-center flex flex-col items-center gap-6">
      <h2 className="text-3xl md:text-5xl text-gradient-gold">Does this sound like you?</h2>
      <div className="max-w-2xl text-left flex flex-col gap-4 text-muted-foreground text-lg">
        <p>😔 You work from sunrise to sunset, but by the end of the month the money is gone?</p>
        <p>😔 Have you seen a neighbor earn from a different crop and thought <span className="highlight-text">"why not me?"</span></p>
        <p>😔 Do you have a piece of land that produces nothing and just stays there?</p>
        <p>😔 Afraid to invest and lose money? (Relax, it is only R$9.90 - risk is ZERO)</p>
        <p>😔 Feel like the market is moving ahead while you are being left behind?</p>
      </div>
      <div className="bg-primary/10 border border-primary/30 rounded-xl p-5 max-w-xl">
        <p className="text-foreground text-xl font-bold">
          ⚡ Every day you wait, another producer starts and gets <span className="highlight-text">ahead of you</span>.
        </p>
      </div>
    </div>
  </section>
);

const SolutionSection = () => {
  const benefits = [
    { icon: <Leaf size={24} className="text-agro-green-light shrink-0 mt-1" />, title: "Grows almost anywhere", desc: "Moringa adapts to drought, heat, and poor soil. Perfect for Brazil." },
    { icon: <TrendingUp size={24} className="text-primary shrink-0 mt-1" />, title: "Real extra income", desc: "Leaves, seeds, and oil sell fast. The market keeps growing." },
    { icon: <Zap size={24} className="text-accent shrink-0 mt-1" />, title: "Cuts feed costs", desc: "Use it as feed for cattle, poultry, and pigs. Smart producers save here." },
    { icon: <BookOpen size={24} className="text-agro-gold shrink-0 mt-1" />, title: "Start from zero", desc: "The kit walks you through everything. Straightforward and practical." },
  ];

  return (
    <section className="section-dark">
      <div className="section-container flex flex-col items-center gap-8">
        <h2 className="text-3xl md:text-5xl text-gradient-gold text-center">
          This Has Already Changed the Lives of Producers Like You
        </h2>
        <p className="text-muted-foreground text-lg text-center max-w-2xl">
          The <span className="highlight-text">Moringa Starter Kit</span> is the shortest path between where you are and where you want to be. Simple, direct, and practical.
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
          💡 You do not need a tractor, experience, or a lot of money. You only need willingness to start.
        </p>
      </div>
    </section>
  );
};

const OfferSection = () => {
  const items = [
    { name: "📘 Ebook: Planting Moringa", price: "R$47.00" },
    { name: "📗 Complete Cultivation Guide", price: "R$37.00" },
    { name: "📕 Moringa Silage Method", price: "R$27.00" },
    { name: "📙 Inoculant Explained (step by step)", price: "R$20.60" },
    { name: "💬 WhatsApp Support (direct access)", price: "R$10.00" },
  ];

  return (
    <section id="comprar" className="section-darker">
      <div className="section-container flex flex-col items-center gap-8">
        <h2 className="text-3xl md:text-5xl text-gradient-gold text-center">
          See Everything You Get for Less Than a Meal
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
            <span className="price-old text-xl">From R$141.60</span>
            <div className="price-new">R$9.90</div>
            <span className="text-accent font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-1">
              <Timer size={14} /> Price valid only while this campaign lasts
            </span>
          </div>
          <CtaButton variant="accent" />
          <div className="mt-4 flex flex-col items-center gap-1">
            <p className="text-xs text-muted-foreground/70">🔒 Your data is protected • Pay by PIX, card, or boleto</p>
            <p className="text-xs text-muted-foreground/70">📱 Works on mobile • Lifetime access</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const AuthoritySection = () => (
  <section className="section-dark">
    <div className="section-container flex flex-col items-center gap-6 text-center">
      <h2 className="text-3xl md:text-5xl text-gradient-gold">Why Have Thousands Already Trusted It?</h2>
      <div className="grid sm:grid-cols-3 gap-4 max-w-2xl w-full">
        {[
          { icon: <ShieldCheck size={32} className="text-agro-green-light" />, text: "Material based on real research tested in Brazilian fields" },
          { icon: <Users size={32} className="text-primary" />, text: "More than 800 producers have downloaded and are applying it" },
          { icon: <Star size={32} className="text-agro-gold" />, text: "Average rating 4.8 ★ from buyers" },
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
    { name: "Carlos - MG", text: "I thought it was a scam for R$9.90. I bought it with doubts. Today I am already in my second planting and my cattle love it.", time: "bought 3 months ago" },
    { name: "Maria - GO", text: "My husband said it was nonsense. Now he is the one taking care of moringa every day. We already reduced feed costs.", time: "bought 45 days ago" },
    { name: "Joao Pedro - MT", text: "I started in a small 500m2 area. Today I already sell dry leaves and I am planning to expand. Best investment I made.", time: "bought 2 months ago" },
    { name: "Ze Antonio - BA", text: "I did not even know what moringa was. The material explains everything in a very simple way. Anyone can do it.", time: "bought 1 month ago" },
  ];

  return (
    <section className="section-darker">
      <div className="section-container flex flex-col items-center gap-8">
        <h2 className="text-3xl md:text-5xl text-gradient-gold text-center">This Is What Producers Say After Starting:</h2>
        <div className="grid sm:grid-cols-2 gap-4 max-w-3xl w-full">
          {testimonials.map((t) => (
            <div key={t.name} className="testimonial-card flex flex-col gap-3">
              <div className="flex gap-1">{[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-primary text-primary" />)}</div>
              <p className="text-sm text-muted-foreground italic">"{t.text}"</p>
              <div className="flex justify-between items-center">
                <p className="text-sm font-semibold text-foreground">- {t.name}</p>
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
    { q: "I have never planted moringa, can I do this?", a: "Absolutely. The material was made for complete beginners. It is step by step with simple language." },
    { q: "Will this work in my region?", a: "Moringa grows from Northeast to South. It loves heat and handles drought well." },
    { q: "R$9.90 sounds too good... is there a catch?", a: "No catch. It is not a subscription and nothing is charged later. One payment, lifetime access. If you do not like it, ask for a refund in 7 days." },
    { q: "Do I need a lot of land?", a: "No. You can start with 200m2 in your backyard. Many producers started like this and expanded." },
    { q: "Do I need expensive equipment?", a: "No. You do not need a tractor or expensive irrigation. Basic tools and willingness are enough." },
    { q: "What if I do not like it?", a: "You can ask for your money back. Simple. 7-day guarantee, no questions asked." },
  ];

  return (
    <section className="section-dark">
      <div className="section-container flex flex-col items-center gap-8">
        <h2 className="text-3xl md:text-5xl text-gradient-gold text-center">Still Unsure? Read This First:</h2>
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
        <span className="text-destructive font-bold text-sm uppercase">Attention - read before leaving</span>
      </div>
      <h2 className="text-3xl md:text-5xl text-gradient-gold">Tomorrow May Be Too Late</h2>
      <p className="text-muted-foreground text-lg max-w-xl">
        This <span className="highlight-text">R$9.90</span> price is a test. We are validating demand and once the target is reached, the price goes back to <span className="line-through text-muted-foreground/50">R$141.60</span>. No warning.
      </p>
      <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-agro-green-light" /> No monthly fee</span>
        <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-agro-green-light" /> No tricks</span>
        <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-agro-green-light" /> Lifetime access</span>
      </div>
      <CtaButton />
    </div>
  </section>
);

const GuaranteeSection = () => (
  <section className="section-darker">
    <div className="section-container text-center flex flex-col items-center gap-6">
      <ShieldCheck size={56} className="text-agro-green-light" />
      <h2 className="text-3xl md:text-5xl text-gradient-gold">The Risk Is 100% Ours - Not Yours</h2>
      <p className="text-muted-foreground text-lg max-w-xl">
        You have <span className="highlight-text">7 days</span> to read, apply, and decide. If you feel it was not worth even R$9.90, send us a message and we refund every cent. <span className="highlight-text">No questions. No bureaucracy. No stress.</span>
      </p>
      <p className="text-xs text-muted-foreground/60 max-w-md">
        In other words, you have nothing to lose. The only risk is staying out and remaining in the same place.
      </p>
    </div>
  </section>
);

const FinalCtaSection = () => (
  <section className="section-dark">
    <div className="section-container text-center flex flex-col items-center gap-6 pb-20">
      <h2 className="text-3xl md:text-5xl text-gradient-gold max-w-2xl">
        In 30 Days You Can Be Harvesting - Or Still in the Same Place.
      </h2>
      <p className="text-muted-foreground text-lg max-w-xl">
        The difference between those who produce and those who stay stuck is <span className="highlight-text">one simple decision</span>. And it costs less than a coffee and bread in town.
      </p>
      <CtaButton variant="accent" large />
      <p className="text-xs text-muted-foreground">🔒 Secure payment • ⚡ Instant access • ✅ 7-day guarantee • 📱 Works on mobile</p>
    </div>
  </section>
);

const IndexEn = () => (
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

export default IndexEn;
