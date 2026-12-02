import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { ContactForm } from "./contact-form";
import {
  ArrowRight,
  Award,
  CalendarClock,
  CircleCheck,
  Coins,
  Factory,
  Globe,
  History,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Quote,
  ShieldCheck,
} from "./icons";
import { LogoMark } from "./logo";
import { company, images } from "./site-data";

/** Stagger delay for a revealed element. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;
/** Delay for the hero's on-load entrance. */
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const primaryBtn =
  "btn inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-navy-deep hover:shadow-[0_14px_30px_-14px_rgba(38,43,94,0.8)]";

function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} ${className}`}>
      <p data-reveal="up" className="eyebrow">
        {eyebrow}
      </p>
      <h2 data-reveal="up" style={delay(90)} className="heading mt-4 text-[34px] sm:text-[44px]">
        {title}
      </h2>
      {intro && (
        <p
          data-reveal="up"
          style={delay(180)}
          className={`mt-5 max-w-[640px] text-[16px] leading-relaxed sm:text-[17px] ${
            center ? "mx-auto" : ""
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <div data-parallax="0.2" className="absolute inset-x-0 -top-[12%] -z-20 h-[124%]">
        <div className="hero-media relative size-full">
          <Image
            src={images.weaving}
            alt="Rows of weaving looms producing white fabric at SM Processing Mills"
            fill
            preload
            sizes="100vw"
            className="object-cover object-[center_55%]"
          />
        </div>
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/55" />

      <div className="wrap flex min-h-[calc(100svh-70px)] max-h-[860px] flex-col justify-center py-24">
        <p className="hero-rise eyebrow text-white/90!" style={d(150)}>
          Established 2005 | Textile Manufacturing
        </p>
        <h1 className="heading mt-6 max-w-[760px] text-[44px] text-white! sm:text-[64px] lg:text-[72px]">
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="hero-line" style={d(250)}>
              Weaving Trust,
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="hero-line" style={d(380)}>
              One Thread at a Time.
            </span>
          </span>
        </h1>
        <p
          className="hero-rise mt-6 max-w-[600px] text-[17px] leading-relaxed text-white/90 sm:text-[19px]"
          style={d(600)}
        >
          Quality woven fabrics, dependable manufacturing, and lasting business relationships. SM
          Processing Mills brings together in-house production expertise and a commitment to
          consistency since 2005.
        </p>
        <div className="hero-rise mt-9 flex flex-wrap gap-4" style={d(760)}>
          <a
            href="#capabilities"
            className="btn inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-[15px] font-semibold text-ink hover:shadow-[0_14px_30px_-12px_rgba(0,0,0,0.45)]"
          >
            Explore Our Capabilities <ArrowRight size={17} />
          </a>
          <a
            href="#contact"
            className="btn inline-flex items-center rounded-md border border-white/35 bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white backdrop-blur hover:bg-white/20"
          >
            Request a Quote
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#highlights"
        aria-label="Scroll to content"
        className="hero-rise absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
        style={d(1100)}
      >
        <span className="flex h-10 w-6 justify-center rounded-full border-2 border-white/50 pt-2">
          <span className="block h-2 w-1 animate-bounce rounded-full bg-white" />
        </span>
      </a>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const highlights = [
  {
    n: "01",
    tag: "Established",
    title: (
      <span data-count="2005" data-count-from="1980">
        2005
      </span>
    ),
    text: "Over two decades of loom-based manufacturing continuity",
    Icon: Award,
  },
  {
    n: "02",
    tag: "Manufacturing",
    title: "In-House Fabric Production",
    text: "Controlled production stages from yarn preparation to woven cloth",
    Icon: Factory,
  },
  {
    n: "03",
    tag: "Business Approach",
    title: "Quality & Consistency",
    text: "Fair pricing paired with dependable manufacturing standards",
    Icon: ShieldCheck,
  },
  {
    n: "04",
    tag: "Market",
    title: "Local & International Buyers",
    text: "Serving fabric traders, wholesalers, and sourcing partners",
    Icon: Globe,
  },
];

export function Highlights() {
  return (
    <section id="highlights" aria-label="Company highlights" className="border-b border-line bg-white">
      <div className="mx-auto grid max-w-[1400px] sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map(({ n, tag, title, text, Icon }, i) => (
          <div
            key={n}
            data-reveal="up"
            style={delay(i * 110)}
            className={`group border-line px-8 py-9 hover:bg-mist lg:px-10 ${
              i > 0 ? "border-t sm:border-t-0" : ""
            } ${i % 2 === 1 ? "sm:border-l" : ""} ${i > 1 ? "sm:border-t lg:border-t-0" : ""} ${
              i === 2 ? "lg:border-l" : ""
            }`}
          >
            <div className="flex items-center justify-between text-muted">
              <span className="text-[12px] font-semibold uppercase tracking-[0.18em]">
                {n} — {tag}
              </span>
              <Icon
                size={17}
                className="text-ink transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-125"
              />
            </div>
            <h3 className="heading mt-3 text-[22px] leading-snug tracking-[-0.02em] tabular-nums">
              {title}
            </h3>
            <p className="mt-3 text-[14.5px] leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const capabilities = [
  {
    title: "Weaving",
    text: "Our weaving operations transform yarn into quality woven fabrics through organized production processes and attention to consistency.",
    img: images.weaving,
    alt: "Weaving looms producing white grey fabric",
    pos: "object-[center_60%]",
  },
  {
    title: "Processing",
    text: "Careful fabric handling and processing practices support the quality and requirements of our finished textile products.",
    img: images.needleLooms,
    alt: "Processing machines with yarn cones and warp threads",
    pos: "object-center",
  },
  {
    title: "Stitching",
    text: "Skilled workmanship and attention to detail help transform prepared textile materials into finished products.",
    img: images.stitching,
    alt: "Stitching floor with rows of industrial sewing machines",
    pos: "object-center",
  },
];

export function Capabilities() {
  return (
    <section id="capabilities" className="bg-mist py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading
          eyebrow="Our Expertise"
          title={
            <>
              Manufacturing Capabilities
              <br className="hidden sm:block" /> Built Around Quality
            </>
          }
          intro="SM Processing Mills focuses on quality-driven loom manufacturing and textile production, combining practical experience with a commitment to dependable results."
        />
        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {capabilities.map((c, i) => (
            <article
              key={c.title}
              data-reveal="up"
              style={delay(120 + i * 130)}
              className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-28px_rgba(30,35,80,0.5)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={c.img}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className={`object-cover transition-[scale] duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110 ${c.pos}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="heading text-[24px] tracking-[-0.02em]">{c.title}</h3>
                <p className="mt-3 flex-1 text-[15.5px] leading-relaxed">{c.text}</p>
                <a
                  href="#process"
                  className="mt-7 inline-flex items-center gap-2 text-[14px] font-semibold text-ink"
                >
                  <span className="link-line">Explore {c.title}</span>
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1.5"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function CheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((t, i) => (
        <li
          key={t}
          data-reveal="up"
          style={delay(250 + i * 90)}
          className="flex items-center gap-3 text-[15.5px] text-ink"
        >
          <CircleCheck size={19} />
          {t}
        </li>
      ))}
    </ul>
  );
}

export function About() {
  return (
    <section id="about" className="overflow-hidden py-20 sm:py-28">
      <div className="wrap grid items-center gap-16 lg:grid-cols-2">
        <div className="relative pb-16 pl-4 sm:pb-20">
          <div
            data-reveal="fade"
            className="dots absolute -left-1 -top-6 h-36 w-28"
            aria-hidden="true"
          />
          <div
            data-reveal="mask"
            className="relative aspect-[4/3] w-[88%] overflow-hidden rounded-xl shadow-[0_20px_50px_-30px_rgba(30,35,80,0.6)]"
          >
            <Image
              src={images.hall}
              alt="Production hall at SM Processing Mills with workers and processing machines"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="mask-img object-cover object-[center_70%]"
            />
          </div>
          <div
            data-reveal="up"
            style={delay(450)}
            className="absolute bottom-0 right-0 aspect-[4/3] w-[55%] overflow-hidden rounded-xl border-[6px] border-white shadow-[0_24px_50px_-20px_rgba(30,35,80,0.5)]"
          >
            <Image
              src={images.fabrics}
              alt="Finished bedding fabrics folded and stacked on the stitching floor"
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover object-[center_40%] transition-[scale] duration-700 hover:scale-105"
            />
          </div>
          <span
            data-reveal="up"
            style={delay(700)}
            className="absolute -bottom-3 left-4 rounded-md bg-navy px-5 py-3 text-[12px] font-bold uppercase tracking-[0.14em] text-white shadow-lg sm:bottom-2"
          >
            Proudly Serving Since 2005
          </span>
        </div>

        <div>
          <p data-reveal="up" className="eyebrow">
            Who We Are
          </p>
          <h2 data-reveal="up" style={delay(90)} className="heading mt-4 text-[36px] sm:text-[46px]">
            Built on Experience.
            <br />
            Driven by Quality.
          </h2>
          <p
            data-reveal="up"
            style={delay(170)}
            className="mt-6 text-[17px] leading-relaxed text-ink/90"
          >
            SM Processing Mills is a loom manufacturer producing quality fabric in-house since 2005.
            We control every stage of production, ensuring consistent quality, fair pricing and
            on-time delivery for local and international buyers.
          </p>
          <p data-reveal="up" style={delay(220)} className="mt-5 text-[16px] leading-relaxed">
            With a commitment to consistency, innovation and timely delivery, we continue to focus on
            building dependable manufacturing relationships and producing woven fabrics that meet our
            customers&apos; requirements.
          </p>
          <CheckList
            className="mt-7"
            items={[
              "In-House Fabric Production",
              "Consistent Quality Standards",
              "Reliable & Timely Delivery",
            ]}
          />
          <div data-reveal="up" style={delay(520)}>
            <a href="#operations" className={`mt-9 ${primaryBtn}`}>
              Discover Our Operations <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const steps = [
  {
    title: "Yarn Preparation",
    text: "Careful preparation and handling of yarn to support smooth and consistent production.",
    img: images.cotton,
    pos: "object-[center_70%]",
  },
  {
    title: "Weaving",
    text: "Transforming prepared yarn into woven fabric through loom-based manufacturing.",
    img: images.weaving,
    pos: "object-[center_45%]",
  },
  {
    title: "Processing & Finishing",
    text: "Fabric handling and finishing processes according to product requirements.",
    img: images.needleLooms,
    pos: "object-center",
  },
  {
    title: "Quality Inspection",
    text: "Reviewing finished fabric for quality and preparing products according to customer requirements.",
    img: images.fabrics,
    pos: "object-[center_30%]",
  },
];

export function Process() {
  return (
    <section id="process" className="bg-mist py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading
          center
          eyebrow="Our Working Process"
          title={
            <>
              From Yarn to Quality
              <br />
              Woven Fabric
            </>
          }
          intro="Every stage of production receives attention to detail, supporting consistent manufacturing quality and dependable customer outcomes."
        />
        <ol className="relative mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <span
            aria-hidden="true"
            data-reveal="line"
            style={delay(500)}
            className="absolute left-[12%] right-[12%] top-[84px] hidden h-px bg-navy/25 lg:block"
          />
          {steps.map((s, i) => (
            <li
              key={s.title}
              data-reveal="up"
              style={delay(200 + i * 170)}
              className="group relative text-center"
            >
              <div className="relative mx-auto size-[168px]">
                <div className="relative size-full overflow-hidden rounded-full border-[6px] border-white shadow-[0_18px_40px_-22px_rgba(30,35,80,0.6)] transition-shadow duration-500 group-hover:shadow-[0_26px_50px_-20px_rgba(30,35,80,0.7)]">
                  <Image
                    src={s.img}
                    alt=""
                    fill
                    sizes="168px"
                    className={`object-cover transition-[scale] duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-115 ${s.pos}`}
                  />
                </div>
                <span className="absolute -left-1 top-1 grid size-11 place-items-center rounded-full border-[3px] border-mist bg-navy font-display text-[14px] font-bold text-white transition-transform duration-500 group-hover:rotate-[360deg]">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="heading mt-7 text-[21px] tracking-[-0.02em]">{s.title}</h3>
              <p className="mx-auto mt-3 max-w-[260px] text-[15px] leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function Products() {
  return (
    <section id="products" className="overflow-hidden py-20 sm:py-28">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2">
        <div>
          <p data-reveal="up" className="eyebrow">
            Our Products
          </p>
          <h2 data-reveal="up" style={delay(90)} className="heading mt-4 text-[36px] sm:text-[46px]">
            Quality Fabrics for
            <br className="hidden sm:block" /> Diverse Requirements
          </h2>
          <p
            data-reveal="up"
            style={delay(170)}
            className="mt-6 max-w-[520px] text-[16.5px] leading-relaxed"
          >
            Explore textile products and woven fabric solutions produced with attention to quality,
            consistency and customer requirements.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {["Woven Fabrics", "Grey Fabric", "Bed Linen", "Home Textiles", "Stitched Products"].map(
              (t, i) => (
                <span
                  key={t}
                  data-reveal="zoom"
                  style={delay(250 + i * 70)}
                  className="cursor-default rounded-full border border-line bg-mist px-4 py-1.5 text-[13px] font-medium text-ink hover:border-navy hover:bg-navy hover:text-white"
                >
                  {t}
                </span>
              ),
            )}
          </div>
          <div data-reveal="up" style={delay(500)}>
            <a href="#contact" className={`mt-9 ${primaryBtn}`}>
              Discuss Your Fabric Requirements <ArrowRight size={16} />
            </a>
          </div>
        </div>
        <div
          data-reveal="mask"
          style={delay(150)}
          className="group relative aspect-[5/4] overflow-hidden rounded-xl shadow-[0_24px_60px_-30px_rgba(30,35,80,0.6)]"
        >
          <Image
            src={images.fabrics}
            alt="Stacks of finished bed linen and home textile fabrics in assorted colours"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="mask-img object-cover object-[center_55%] group-hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function Commitment() {
  return (
    <section id="commitment" className="overflow-hidden bg-mist py-20 sm:py-28">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
        <div
          data-reveal="mask"
          className="group relative aspect-[4/3] overflow-hidden rounded-xl shadow-[0_20px_50px_-30px_rgba(30,35,80,0.6)]"
        >
          <Image
            src={images.hall}
            alt="Spacious production hall with daylight skylights and processing equipment"
            fill
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="mask-img object-cover object-[center_45%] group-hover:scale-105"
          />
        </div>
        <div>
          <p data-reveal="up" className="eyebrow">
            Our Commitment
          </p>
          <h2 data-reveal="up" style={delay(90)} className="heading mt-4 text-[36px] sm:text-[46px]">
            Quality Is at the Heart
            <br className="hidden sm:block" /> of Everything We Do
          </h2>
          <p data-reveal="up" style={delay(170)} className="mt-6 text-[16.5px] leading-relaxed">
            At SM Processing Mills, we understand that quality and consistency are essential to
            successful textile manufacturing. Our focus on in-house production, careful processes and
            customer requirements helps us build lasting trust.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              "In-House Fabric Production",
              "Consistent Quality",
              "Fair Pricing",
              "Timely Delivery",
              "Customer Satisfaction",
            ].map((t, i) => (
              <li
                key={t}
                data-reveal="up"
                style={delay(250 + i * 80)}
                className="group/item flex items-center gap-3 rounded-md border border-line bg-white px-4 py-3 text-[14.5px] font-medium text-ink hover:-translate-y-0.5 hover:border-navy/40 hover:shadow-[0_12px_24px_-16px_rgba(30,35,80,0.5)]"
              >
                <CircleCheck
                  size={18}
                  className="transition-transform duration-500 group-hover/item:rotate-[360deg]"
                />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const leaders = [
  { name: "Tariq Munir (Late)", initials: "TM", role: "Business Director" },
  { name: "Afaq Ahmad", initials: "AA", role: "Business Director" },
  { name: "Rana Muhammad Latif", initials: "RL", role: "Business Director" },
  { name: "Asif Muhammad", initials: "AM", role: "Business Director" },
];

export function Leadership() {
  return (
    <section id="leadership" className="py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading
          eyebrow="Our Leadership"
          title="The People Behind Our Business"
          intro="Our business is guided by experienced leadership and a shared commitment to textile manufacturing, quality and long-term business relationships."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {leaders.map((l, i) => (
            <div
              key={l.name}
              data-reveal="up"
              style={delay(150 + i * 110)}
              className="group rounded-xl border border-line bg-mist p-6 hover:-translate-y-1.5 hover:border-navy/50 hover:bg-white hover:shadow-[0_24px_44px_-28px_rgba(30,35,80,0.55)]"
            >
              <div className="weave grid size-14 place-items-center rounded-md font-display text-[17px] font-bold text-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                {l.initials}
              </div>
              <h3 className="heading mt-6 text-[18px] tracking-[-0.01em]">{l.name}</h3>
              <p className="mt-1.5 text-[14px]">{l.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function CeoMessage() {
  return (
    <section id="ceo-message" className="border-t border-line bg-mist py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading center eyebrow="Leadership Message" title="Our CEO's Message" />
        <figure
          data-reveal="zoom"
          style={delay(150)}
          className="mx-auto mt-10 max-w-[840px] rounded-xl border border-line bg-white p-8 hover:shadow-[0_30px_60px_-40px_rgba(30,35,80,0.55)] sm:p-12"
        >
          <Quote size={40} className="text-ink" />
          <blockquote className="mt-6 font-display text-[19px] font-medium leading-[1.65] text-ink sm:text-[22px]">
            “SM Processing Mills was founded in 2005 to deliver fabric our customers can trust. Our
            mission is to grow responsibly, supporting our people and community while respecting the
            environment. Quality and timely delivery are the backbone of everything we do. We
            anticipate our customers&apos; needs and deliver fabrics that help their businesses
            grow.”
          </blockquote>
          <figcaption className="mt-8 flex flex-wrap items-end justify-between gap-3 border-t border-line pt-6">
            <div>
              <p className="heading text-[20px] tracking-[-0.01em]">Mirza Shahid Munir</p>
              <p className="mt-1 text-[14px]">Managing Director</p>
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
              Leadership | SM Processing Mills
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const reasons = [
  {
    title: "Experience Since 2005",
    text: "Built on years of experience in loom-based textile manufacturing.",
    Icon: History,
  },
  {
    title: "In-House Production",
    text: "Quality fabric production managed through our manufacturing operations.",
    Icon: Factory,
  },
  {
    title: "Fair Pricing",
    text: "A business approach focused on delivering value to our customers.",
    Icon: Coins,
  },
  {
    title: "Timely Delivery",
    text: "A commitment to dependable production planning and customer requirements.",
    Icon: CalendarClock,
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading
          eyebrow="Why Partner With Us"
          title={
            <>
              Why Businesses Choose
              <br className="hidden sm:block" /> SM Processing Mills
            </>
          }
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ title, text, Icon }, i) => (
            <div
              key={title}
              data-reveal="up"
              style={delay(150 + i * 110)}
              className="group rounded-xl border border-line bg-white p-6 hover:-translate-y-1.5 hover:border-navy/50 hover:shadow-[0_24px_44px_-28px_rgba(30,35,80,0.55)]"
            >
              <span className="grid size-10 place-items-center rounded-md bg-[#e9ebf3] text-ink transition-colors duration-300 group-hover:bg-navy group-hover:text-white">
                <Icon size={19} />
              </span>
              <h3 className="heading mt-7 text-[18px] tracking-[-0.01em]">{title}</h3>
              <p className="mt-4 text-[14.5px] leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function CallToAction() {
  return (
    <section className="relative isolate overflow-hidden">
      <div data-parallax="0.18" className="absolute inset-x-0 -top-[20%] -z-20 h-[140%]">
        <Image
          src={images.needleLooms}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[center_40%]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-navy/85" />
      <div className="wrap py-24 text-center sm:py-32">
        <h2
          data-reveal="up"
          className="heading mx-auto max-w-[640px] text-[36px] text-white! sm:text-[48px]"
        >
          Let&apos;s Build Your Next Textile Project Together
        </h2>
        <p
          data-reveal="up"
          style={delay(120)}
          className="mx-auto mt-6 max-w-[560px] text-[16.5px] leading-relaxed text-white/85 sm:text-[18px]"
        >
          Looking for quality woven fabrics and a dependable manufacturing partner? Connect with SM
          Processing Mills to discuss your requirements.
        </p>
        <div data-reveal="up" style={delay(240)} className="mt-9 flex flex-wrap justify-center gap-4">
          <a
            href="#contact"
            className="btn inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-[15px] font-semibold text-ink hover:shadow-[0_14px_30px_-12px_rgba(0,0,0,0.5)]"
          >
            Request a Quote <ArrowRight size={16} />
          </a>
          <a
            href={company.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn inline-flex items-center rounded-md border border-white/35 bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white backdrop-blur hover:bg-white/20"
          >
            Contact Our Team
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function Contact() {
  const rows = [
    { Icon: MapPin, label: "Official Business Address", value: company.address },
    { Icon: Phone, label: "Phone", value: company.phone, href: company.phoneHref },
    { Icon: Mail, label: "Email", value: company.email, href: `mailto:${company.email}` },
    {
      Icon: MessageSquare,
      label: "WhatsApp Direct",
      value: company.whatsapp,
      href: company.whatsappHref,
      green: true,
    },
  ];

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading
            eyebrow="Get in Touch"
            title={
              <>
                Let&apos;s Start
                <br />a Conversation
              </>
            }
            intro="Connect with SM Processing Mills for fabric enquiries, manufacturing discussions and business opportunities."
          />
          <div
            data-reveal="up"
            style={delay(250)}
            className="mt-9 rounded-xl border border-line bg-mist p-7"
          >
            <p className="heading text-[18px] tracking-[-0.01em]">SM Processing Mills</p>
            <p className="mt-1 text-[12.5px]">Established 2005 · Faisalabad, Pakistan</p>
            <ul className="mt-6 space-y-5">
              {rows.map(({ Icon, label, value, href, green }) => (
                <li key={label} className="group flex gap-4">
                  <Icon
                    size={20}
                    className={`mt-0.5 shrink-0 transition-transform duration-300 group-hover:scale-125 ${
                      green ? "text-whatsapp" : "text-ink"
                    }`}
                  />
                  <div className="text-[14px] leading-relaxed">
                    <p className="font-semibold text-ink">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="link-line hover:text-ink"
                        {...(href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {value}
                      </a>
                    ) : (
                      <p>{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div data-reveal="right" style={delay(150)}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function Footer() {
  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "Who We Are", href: "#about" },
    { label: "Our Operations", href: "#operations" },
    { label: "Our Products", href: "#products" },
    { label: "Leadership", href: "#leadership" },
    { label: "Contact Us", href: "#contact" },
  ];
  const caps = ["Weaving", "Processing", "Stitching", "Woven Fabrics", "Home Textiles"];
  const linkCls = "link-line transition-colors hover:text-white";

  return (
    <footer className="bg-navy text-white/80">
      <div className="wrap grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr]">
        <div data-reveal="up">
          <a href="#home" className="flex items-center gap-3">
            <LogoMark light size={34} />
            <span>
              <span className="block font-display text-[16px] font-extrabold tracking-[-0.01em] text-white">
                SM PROCESSING MILLS
              </span>
              <span className="block text-[11px] text-white/75">{company.tagline}</span>
            </span>
          </a>
          <p className="mt-6 max-w-[260px] text-[14.5px] leading-relaxed">
            Quality woven fabric manufacturing with a commitment to consistency, innovation and
            timely delivery since 2005.
          </p>
        </div>

        <div data-reveal="up" style={delay(100)}>
          <h3 className="text-[14px] font-bold uppercase tracking-[0.16em] text-white">
            Quick Links
          </h3>
          <ul className="mt-5 space-y-2.5 text-[14.5px]">
            {quickLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} className={linkCls}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal="up" style={delay(200)}>
          <h3 className="text-[14px] font-bold uppercase tracking-[0.16em] text-white">
            Our Capabilities
          </h3>
          <ul className="mt-5 space-y-2.5 text-[14.5px]">
            {caps.map((c) => (
              <li key={c}>
                <a href="#capabilities" className={linkCls}>
                  {c}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal="up" style={delay(300)}>
          <h3 className="text-[14px] font-bold uppercase tracking-[0.16em] text-white">
            Contact Information
          </h3>
          <p className="mt-5 text-[14.5px] font-semibold text-white">{company.name}</p>
          <ul className="mt-3 space-y-3 text-[14.5px]">
            <li className="flex items-center gap-3">
              <MapPin size={17} /> {company.city}
            </li>
            <li>
              <a href={company.phoneHref} className="flex items-center gap-3 hover:text-white">
                <Phone size={17} /> {company.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-3 break-all hover:text-white"
              >
                <Mail size={17} className="shrink-0" /> {company.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-wrap items-center justify-between gap-3 py-6 text-[13px] text-white/65">
          <p>© 2026 SM Processing Mills. All rights reserved.</p>
          <p>Faisalabad, Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
