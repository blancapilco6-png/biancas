import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Phone, Mail, Sparkles, CalendarClock, Home, Truck, SquareStack, Trees, ShieldCheck, HeartHandshake, Star, Check } from "lucide-react";
import kanin from "@/assets/kanin.png";
import kaninCentered from "@/assets/kanin-centered.png";
import hero from "@/assets/hero.jpg";
import fotoHem from "@/assets/foto-hem.jpg";
import fotoFlytt from "@/assets/foto-flytt.jpg";
import fotoFonster from "@/assets/foto-fonster.jpg";
import fotoTradgard from "@/assets/foto-tradgard.jpg";
import teamAsset from "@/assets/team.jpeg.asset.json";
import { campaign, pricingYears } from "@/lib/pricing";

const PHONE = "072-281 06 25";
const PHONE_HREF = "tel:+46722810625";
const EMAIL = "info@stadbiancasab.se";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Städ Biancas AB – Prisvärd städservice i Stockholm" },
      { name: "description", content: "Hemstädning, flyttstädning, fönsterputs och trädgårdsservice i hela Stockholm. Från 179 kr/tim efter RUT. 100% nöjd-kund-garanti." },
      { property: "og:title", content: "Städ Biancas AB – Städservice i Stockholm" },
      { property: "og:description", content: "Professionell och prisvärd städ- och trädgårdsservice i Stockholm. Ring 072-281 06 25." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://stadbiancasab.se/" },
      { property: "og:image", content: `https://stadbiancasab.se${teamAsset.url}` },
      { name: "twitter:image", content: `https://stadbiancasab.se${teamAsset.url}` },
    ],
    links: [{ rel: "canonical", href: "https://stadbiancasab.se/" }],
  }),
  component: Index,
});
const __unused = [
    ],
  }),
  component: Index,
});

const services = [
  { icon: Home, title: "Hemstädning", lead: "Regelbunden och noggrann städning av ditt hem med fokus på kvalitet och flexibilitet.", text: "Våra medarbetare ser till att du alltid har ett rent och fräscht hem." },
  { icon: Truck, title: "Flyttstädning", lead: "Smidig och effektiv flyttstädning som möter höga krav för ditt nya eller gamla hem.", text: "Vi garanterar en noggrann städning för en problemfri flytt." },
  { icon: SquareStack, title: "Fönsterputs", lead: "Klart och skinande rena fönster som släpper in mer ljus i hemmet.", text: "Vi använder professionella metoder för bästa resultat." },
  { icon: Trees, title: "Trädgårdsservice", lead: "Gräsklippning, lövupptagning och annan skötsel året runt.", text: "Vi hjälper dig hålla din trädgård välskött och inbjudande." },
];

const gallery = [
  { img: fotoHem, title: "Hemstädning", text: "Regelbunden och noggrann städning som gör hemmet fräscht varje vecka.", alt: "Städare torkar ett soffbord i ett ljust vardagsrum" },
  { img: fotoFlytt, title: "Flyttstädning", text: "Noggrann städning för en problemfri flytt.", alt: "Städare gör rent i ett tomt köksskåp bredvid flyttkartonger" },
  { img: fotoFonster, title: "Fönsterputs", text: "Klart och skinande rena fönster som släpper in mer ljus i hemmet.", alt: "Fönsterputs med skrapa på ett stort ljust fönster" },
  { img: fotoTradgard, title: "Trädgårdsservice", text: "Gräsklippning, lövupptagning och annan skötsel året runt.", alt: "Trädgårdsskötare rakes löv på en gräsmatta vid ett trähus" },
];

const priceFreq = [["Varje vecka", "219 kr"], ["Varannan vecka", "229 kr"], ["Var tredje vecka", "259 kr"], ["En gång i månaden", "279 kr"], ["Mer sällan", "299 kr"]];
const priceRut = [["Regelbunden städning", "219 kr/tim"], ["Engångsstädning", "229 kr/tim"], ["Flyttstädning", "179 kr/tim"], ["Storstädning", "239 kr/tim"], ["Fönsterputs", "239 kr/tim"]];
const priceCompany = [["Kontorsstädning", "379 kr/tim"], ["Trappstädning", "379 kr/tim"], ["Byggstädning", "379 kr/tim"]];
const sizes = [["1:a – 30 kvm", "1,5–2 h"], ["1:a – 40 kvm", "2–2,5 h"], ["2:a – 50 kvm", "2,5–3 h"], ["2:a – 60 kvm", "3–3,5 h"], ["3:a – 70 kvm", "3,5–4 h"], ["4:a – 90 kvm", "4–5 h"], ["Enplansvilla – 100 kvm", "4–6 h"], ["Tvåplansvilla – 140 kvm", "6–8 h"]];

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-3">
      <span className="grid h-14 w-14 place-items-center overflow-hidden rounded-full bg-cream ring-2 ring-brand/20">
        <img src={kaninCentered} alt="Städ Biancas kanin" width={600} height={600} className="h-full w-full object-contain" />
      </span>
      <span className="leading-tight">
        <span className="block font-display text-xl font-semibold text-ink">Städ Biancas</span>
        <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-brand">AB · Stockholm</span>
      </span>
    </a>
  );
}

function CampaignStarSide() {
  return (
    <div
      className="flex items-center gap-5 sm:gap-7"
      aria-label={`Kampanj: ${campaign.hourlyPrice} kr/timme inkl. storstädning`}
    >
      <div className="relative h-36 w-36 shrink-0 drop-shadow-soft sm:h-44 sm:w-44" aria-hidden="true">
        <svg viewBox="0 0 280 280" className="absolute inset-0 h-full w-full">
          <path
            d="M140 12 L182 84 L264 102 L208 164 L216 247 L140 214 L64 247 L72 164 L16 102 L98 84 Z"
            fill="var(--card)"
            stroke="var(--brand)"
            strokeWidth="11"
            strokeLinejoin="round"
          />
        </svg>
        <p className="absolute inset-0 flex items-center justify-center pt-1 font-display text-4xl font-semibold text-brand sm:text-[40px]">
          {campaign.hourlyPrice}
        </p>
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand sm:text-sm">Kampanjpris</p>
        <p className="mt-1 font-display text-3xl font-semibold leading-none text-ink sm:text-4xl">kr/timme</p>
        <p className="mt-2 text-base text-muted-foreground sm:text-lg">inkl. storstädning</p>
      </div>
    </div>
  );
}

function PriceCard({ title, sub, rows, highlight }: { title: string; sub: string; rows: string[][]; highlight?: boolean }) {
  return (
    <div className={`rounded-3xl p-8 ${highlight ? "bg-brand text-primary-foreground shadow-soft" : "bg-card shadow-soft"}`}>
      <h3 className="text-2xl font-semibold">{title}</h3>
      <p className={`mt-1 text-sm ${highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{sub}</p>
      <ul className="mt-6 space-y-3">
        {rows.map(([k, v]) => (
          <li key={k} className={`flex justify-between gap-4 border-b pb-3 text-sm ${highlight ? "border-primary-foreground/20" : "border-border"}`}>
            <span>{k}</span><span className="font-semibold">{v}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Index() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const body = `Namn: ${form.name}\nE-post: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Offertförfrågan")}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div id="top" className="bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#tjanster" className="hover:text-brand">Tjänster</a>
            <a href="#priser" className="hover:text-brand">Priser</a>
            <a href="#lofte" className="hover:text-brand">Vårt löfte</a>
            <a href="#kontakt" className="hover:text-brand">Kontakt</a>
          </nav>
          <a href={PHONE_HREF} className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-brand-deep">
            <Phone className="h-4 w-4" /> <span className="hidden sm:inline">{PHONE}</span><span className="sm:hidden">Ring</span>
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <div className="-mt-8 mb-6 flex justify-center sm:justify-start"><CampaignStarSide /></div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">Om oss</p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.05] text-ink md:text-6xl">
            Din specialist på prisvärd städservice i Stockholm
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Städ Biancas AB är din pålitliga partner för billig och professionell hemstädning, flyttstädning, fönsterputs och trädgårdsservice i hela Stockholm. Våra erfarna medarbetare arbetar noggrant för att ge dig ett rent och trivsamt hem.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="flex gap-3"><Sparkles className="mt-1 h-5 w-5 shrink-0 text-brand" /><div><p className="font-semibold">Brett utbud av tjänster</p><p className="text-sm text-muted-foreground">Hemstädning, flyttstädning, fönsterputs och trädgård – efter dina behov.</p></div></div>
            <div className="flex gap-3"><CalendarClock className="mt-1 h-5 w-5 shrink-0 text-brand" /><div><p className="font-semibold">Flexibel kundanpassning</p><p className="text-sm text-muted-foreground">Flexibla tider, även helger, för att passa din livsstil.</p></div></div>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#kontakt" className="rounded-full bg-brand px-7 py-3.5 font-semibold text-primary-foreground shadow-soft hover:bg-brand-deep">Boka städning</a>
            <a href="#kontakt" className="rounded-full border border-ink/15 px-7 py-3.5 font-semibold text-ink hover:border-brand hover:text-brand">Få offert</a>
          </div>
        </div>
        <div className="relative">
          <img src={hero} alt="Nystädat ljust hem i Stockholm" width={1600} height={1008} className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-soft lg:aspect-[4/4.6]" />
          <div className="absolute -bottom-8 -left-4 flex items-center gap-4 rounded-3xl bg-card p-4 pr-6 shadow-soft md:-left-10">
            <img src={kanin} alt="" width={385} height={500} className="h-28 w-auto" />
            <div>
              <div className="flex text-brand">{[0,1,2,3,4].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
              <p className="mt-1 font-display text-lg font-semibold text-ink">Städ att lita på</p>
              <p className="text-xs text-muted-foreground">100% nöjd-kund-garanti</p>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-cream py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-3">
          {[["Flexibla städtjänster", "Hemstädning och flyttstädning med hög kvalitet som anpassas efter dina behov och schema."], ["Professionell fönsterputs", "Låt våra experter ge dina fönster en skinande ren yta för ett ljusare hem."], ["Trädgårdsservice året runt", "Gräsklippning, lövupptagning och andra skötseluppgifter."]].map(([t, d]) => (
            <div key={t} className="border-l-2 border-brand pl-5">
              <h3 className="text-xl font-semibold text-ink">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Teamet på väg */}
      <section className="bg-ink">
        <div className="relative isolate overflow-hidden">
          <img
            src={teamAsset.url}
            alt="Städ Biancas team med hinkar, maskiner och städmaterial på väg in till en kund i Stockholm"
            width={1536}
            height={1024}
            loading="lazy"
            className="h-[260px] w-full object-cover object-[center_40%] md:h-[440px] md:object-[center_15%] lg:h-[520px]"
          />
          <div className="absolute inset-x-0 bottom-0 hidden h-2/3 bg-linear-to-t from-ink/85 via-ink/30 to-transparent md:block" />
          <div className="mx-auto max-w-7xl px-6 pt-8 pb-10 md:absolute md:inset-x-0 md:bottom-0 md:pt-0 md:pb-14">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary-foreground">Teamet på väg</p>
            <h2 className="mt-3 max-w-2xl font-display text-2xl font-semibold text-balance text-primary-foreground md:text-5xl">
              Vi kommer till dig – i hela Stockholm
            </h2>
            <p className="mt-3 max-w-xl text-sm text-pretty text-primary-foreground/80 md:max-w-2xl md:text-base">
              Erfarna medarbetare med rätt utrustning och noggranna metoder, även på helger.
            </p>
          </div>
        </div>
      </section>

      {/* Brand */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="overflow-hidden rounded-[2.5rem] bg-cream">
          <div className="grid items-center gap-10 p-8 md:grid-cols-[auto_1fr] md:gap-16 md:p-14">
            <div className="mx-auto grid h-64 w-64 place-items-center rounded-full bg-background ring-8 ring-brand/10 md:h-80 md:w-80">
              <img src={kaninCentered} alt="Städ Biancas kanin" width={600} height={600} className="h-full w-full object-contain" />
            </div>
            <div className="text-center md:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">Vårt signum</p>
              <h2 className="mt-4 font-display text-4xl font-semibold text-ink md:text-5xl">Städ Biancas AB</h2>
              <p className="mt-4 max-w-xl text-muted-foreground">
                Vi älskar vår stad och arbetar med hjärta, kvalitet och ansvar för vår community – i hela Stockholm, även helger.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
                {["Kvalitet", "Trygghet", "Skinande rent"].map(t => (
                  <span key={t} className="rounded-full bg-background px-4 py-1.5 text-sm font-semibold text-brand ring-1 ring-brand/15">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="tjanster" className="mx-auto max-w-7xl px-6 py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">Våra tjänster</p>
        <h2 className="mt-4 max-w-2xl text-4xl font-semibold text-ink md:text-5xl">Professionell städservice för hem och företag</h2>
        <p className="mt-4 max-w-xl text-muted-foreground">Vi anpassar våra tjänster för att möta dina specifika behov med kvalitet och trygghet.</p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, lead, text }) => (
            <div key={title} className="group rounded-3xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:shadow-soft">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-brand group-hover:bg-brand group-hover:text-primary-foreground"><Icon className="h-6 w-6" /></span>
              <h3 className="mt-6 text-2xl font-semibold text-ink">{title}</h3>
              <p className="mt-3 text-sm font-medium">{lead}</p>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">Från vårt arbete</p>
        <h2 className="mt-4 max-w-2xl text-4xl font-semibold text-ink md:text-5xl">Så ser det ut när vi är klara</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {gallery.map(({ img, title, text, alt }) => (
            <figure key={title} className="group overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
              <img src={img} alt={alt} width={1024} height={768} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
              <figcaption className="p-6">
                <h3 className="text-xl font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Prices */}
      <section id="priser" className="bg-muted py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">Priser {pricingYears.join(" & ")}</p>
          <h2 className="mt-4 text-4xl font-semibold text-ink md:text-5xl">Vad kostar städning per timme?</h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <PriceCard title="Pris per timme" sub="Exkl. RUT-avdrag" rows={priceFreq} />
            <PriceCard title="Pris efter RUT-avdrag" sub="Vad du faktiskt betalar" rows={priceRut} highlight />
            <PriceCard title="Städning för företag" sub="Inkl. moms" rows={priceCompany} />
          </div>
          <div className="mt-6 rounded-3xl bg-card p-8 shadow-soft">
            <h3 className="text-2xl font-semibold text-ink">Bostadsyta & tidsåtgång</h3>
            <div className="mt-6 grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
              {sizes.map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-border pb-3 text-sm"><span>{k}</span><span className="font-semibold">{v}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Promise */}
      <section id="lofte" className="bg-ink py-24 text-primary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">Vårt löfte</p>
            <h2 className="mt-4 text-4xl font-semibold md:text-5xl">Premium städservice i Stockholm</h2>
            <p className="mt-6 text-primary-foreground/70">Premium service. Trygghet. Perfekt resultat.</p>
            <div className="mt-8 flex gap-3">
              <a href="#kontakt" className="rounded-full bg-brand px-7 py-3.5 font-semibold hover:bg-brand-deep">Boka</a>
              <a href="#kontakt" className="rounded-full border border-primary-foreground/25 px-7 py-3.5 font-semibold hover:border-brand">Kontakt</a>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {[[ShieldCheck, "100% nöjd-kund-garanti", "Är du inte helt nöjd? Då kommer vi tillbaka och städar om – helt utan extra kostnad."], [HeartHandshake, "Ett lokalt team", "Vi älskar vår stad och arbetar med hjärta, kvalitet och ansvar för vår community."], [Sparkles, "Skinande rent – varje gång", "Ditt skinande hem är vårt löfte, städning på högsta nivå."]].map(([Icon, t, d]) => {
              const I = Icon as typeof ShieldCheck;
              return (
                <div key={t as string} className="rounded-3xl border border-primary-foreground/10 p-6">
                  <I className="h-7 w-7 text-brand" />
                  <h3 className="mt-5 text-xl font-semibold">{t as string}</h3>
                  <p className="mt-2 text-sm text-primary-foreground/70">{d as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="kontakt" className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">Kontakta oss</p>
          <h2 className="mt-4 text-4xl font-semibold text-ink md:text-5xl">Få en kostnadsfri offert och personlig service</h2>
          <p className="mt-4 text-muted-foreground">Vi anpassar oss efter dina behov och önskemål. Kontakta Städ Biancas AB för professionell och prisvärd städ- och trädgårdsservice i Stockholm.</p>
          <ul className="mt-8 space-y-4">
            <li><a href={PHONE_HREF} className="flex items-center gap-4 font-semibold hover:text-brand"><span className="grid h-11 w-11 place-items-center rounded-full bg-accent text-brand"><Phone className="h-5 w-5" /></span>{PHONE}</a></li>
            <li><a href={`mailto:${EMAIL}`} className="flex items-center gap-4 font-semibold hover:text-brand"><span className="grid h-11 w-11 place-items-center rounded-full bg-accent text-brand"><Mail className="h-5 w-5" /></span>{EMAIL}</a></li>
          </ul>
          <ul className="mt-8 space-y-2 text-sm text-muted-foreground">
            {["Kostnadsfri offert", "RUT-avdrag direkt på fakturan", "Hela Stockholm, även helger"].map(t => <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-brand" />{t}</li>)}
          </ul>
        </div>
        <form onSubmit={submit} className="space-y-4 rounded-3xl bg-card p-8 shadow-soft">
          {(["name", "email"] as const).map(f => (
            <label key={f} className="block text-sm font-medium">
              {f === "name" ? "Namn" : "E-post"}
              <input required type={f === "email" ? "email" : "text"} value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:border-brand" />
            </label>
          ))}
          <label className="block text-sm font-medium">Meddelande
            <textarea required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:border-brand" />
          </label>
          <button className="w-full rounded-full bg-brand py-3.5 font-semibold text-primary-foreground hover:bg-brand-deep">Skicka</button>
        </form>
      </section>

      <footer className="border-t border-border bg-cream">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground md:flex-row">
          <Logo />
          <p>© {new Date().getFullYear()} Städ Biancas AB · {EMAIL} · {PHONE}</p>
        </div>
      </footer>
    </div>
  );
}
