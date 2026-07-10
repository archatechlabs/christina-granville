import { ArrowRight, Download, Handshake, Mic, MonitorPlay, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import MobileNav from "@/components/MobileNav";
import ShopProductIcon from "@/components/ShopProductIcon";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Media", href: "#media" },
  { label: "Brands", href: "#brands" },
  { label: "Basketball", href: "#basketball" },
  { label: "Content", href: "#content" },
  { label: "Shop", href: "#shop" },
  { label: "Contact", href: "#contact" },
];

const STATS = [
  { value: "250M+", label: "Social Views" },
  { value: "500+", label: "Hosted Events" },
  { value: "50+", label: "Brand Partnerships" },
  { value: "1M+", label: "Followers Across Platforms" },
  { value: "100+", label: "Community Events" },
];

const SERVICES = [
  {
    num: "01",
    title: "HOST",
    items: [
      "Corporate Events",
      "Sports Events & Tournaments",
      "Award Shows & Galas",
      "Panel Moderation",
      "Red Carpet & Live Broadcast",
    ],
    image: "/images/hero-main.jpg",
  },
  {
    num: "02",
    title: "BRAND PARTNERSHIPS",
    items: [
      "Social Media Campaigns",
      "Product Launches",
      "Brand Ambassadorships",
      "Commercial & Print",
      "Event Activations",
    ],
    image: "/images/photo-3.png",
  },
  {
    num: "03",
    title: "SPEAKING",
    items: [
      "Women in Sports",
      "Youth Motivation",
      "Entrepreneurship",
      "Fitness & Wellness",
      "Media & Branding",
    ],
    image: "/images/career.png",
  },
  {
    num: "04",
    title: "BASKETBALL",
    items: [
      "Skills Clinics",
      "Youth Camps",
      "Celebrity Games",
      "Private Sessions",
      "Community Outreach",
    ],
    image: "/images/photo-2.jpg",
  },
];

const BRANDS = [
  "Nike",
  "ESPN",
  "BET",
  "NCAA",
  "Essence",
  "Final Four",
  "WNBA",
  "Wilson",
  "Gatorade",
];

const PARTNERSHIP_IMAGES = [
  { src: "/images/hero-main.jpg", alt: "Christina hosting event" },
  { src: "/images/photo-3.png", alt: "Christina brand partnership" },
  { src: "/images/career.png", alt: "Christina on stage" },
  { src: "/images/photo-2.jpg", alt: "Christina basketball" },
  { src: "/images/as-seen-on.png", alt: "As seen on media" },
];

const CONTENT_ITEMS = [
  {
    title: "Essence Festival Host Recap",
    date: "Featured Event",
    image: "/images/hero-main.jpg",
  },
  {
    title: "NCAA Final Four Coverage",
    date: "Sports Media",
    image: "/images/photo-3.png",
  },
  {
    title: "Community Basketball Camp",
    date: "Youth Outreach",
    image: "/images/photo-2.jpg",
  },
];

const SHOP_ITEMS = [
  { name: "Ms. Basketball Official Ball", price: "$45", icon: "ball" as const },
  { name: "Ms. Basketball Hoodie", price: "$65", icon: "hoodie" as const },
  { name: "Ms. Basketball Tee", price: "$35", icon: "tee" as const },
  { name: "Brand Water Bottle", price: "$25", icon: "bottle" as const },
  { name: "Ms. Basketball Cap", price: "$30", icon: "cap" as const },
];

const FOOTER_LINKS = [
  "Home",
  "About",
  "Services",
  "Media",
  "Brands",
  "Contact",
  "Privacy Policy",
  "Terms of Service",
];

function OrangeButton({
  children,
  href = "#contact",
  variant = "solid",
  className = "",
}: {
  children: React.ReactNode;
  href?: string;
  variant?: "solid" | "outline";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-all duration-300 sm:px-6 sm:text-sm";
  const styles =
    variant === "solid"
      ? "bg-brand-orange text-white hover:bg-brand-orange-hover hover:scale-105"
      : "border-2 border-white text-white hover:bg-white hover:text-brand-dark";

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-brand-dark/95 backdrop-blur-md supports-[padding:max(0px)]:pt-[env(safe-area-inset-top)]">
      <div className="section-padding mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 sm:h-16 lg:h-20">
        <Link href="#home" className="min-w-0 shrink">
          <p className="heading-display truncate text-base leading-none text-white sm:text-lg lg:text-xl">
            Christina Granville
          </p>
          <p
            className="truncate text-[11px] text-brand-orange sm:text-xs lg:text-sm"
            style={{ fontFamily: "var(--font-pacifico)" }}
          >
            Ms. Basketball
          </p>
        </Link>

        <nav className="hidden items-center gap-6 xl:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-widest text-white/80 transition-colors hover:text-brand-orange"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <OrangeButton href="#contact" className="hidden xl:inline-flex">
            Book Christina <ArrowRight size={16} />
          </OrangeButton>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const galleryImages = [
    "/images/photo-2.jpg",
    "/images/photo-3.png",
    "/images/career.png",
    "/images/as-seen-on.png",
  ];

  return (
    <section id="home" className="relative pt-14 sm:pt-16 lg:min-h-screen lg:pt-20">
      <div className="section-padding mx-auto grid max-w-7xl gap-8 py-8 sm:py-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12 lg:py-20">
        <div className="relative z-10 animate-fade-up order-2 lg:order-1">
          <p
            className="mb-2 text-2xl text-brand-orange sm:text-3xl md:text-4xl lg:text-5xl"
            style={{ fontFamily: "var(--font-pacifico)" }}
          >
            Ms. Basketball
          </p>
          <h1 className="heading-display text-[2.65rem] leading-[0.92] text-white sm:text-5xl md:text-7xl lg:text-8xl">
            The Face of
            <br />
            <span className="text-brand-orange">Basketball</span>
            <br />
            Culture.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/70 sm:mt-6 md:text-base">
            Athlete. Host. Storyteller. Brand Partner. Christina Granville brings
            energy, authenticity, and star power to every court, stage, and
            screen she touches.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
            <OrangeButton href="#contact" className="w-full sm:w-auto">
              Book Christina <ArrowRight size={16} />
            </OrangeButton>
            <OrangeButton href="#media" variant="outline" className="w-full sm:w-auto">
              <Play size={16} fill="currentColor" /> Watch Reel
            </OrangeButton>
          </div>
        </div>

        <div className="relative order-1 lg:order-2">
          <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-sm sm:max-w-lg lg:mx-0 lg:aspect-[3/4] lg:max-w-none lg:w-[420px]">
            <Image
              src="/images/hero-main.jpg"
              alt="Christina Granville hosting with ESPN microphone"
              fill
              className="object-cover object-top"
              priority
              sizes="(max-width: 1024px) 90vw, 420px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-transparent to-transparent" />
          </div>

          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:hidden">
            {galleryImages.map((src, i) => (
              <div
                key={src}
                className="relative h-14 w-14 shrink-0 overflow-hidden border-2 border-brand-orange/50 sm:h-16 sm:w-16"
              >
                <Image
                  src={src}
                  alt={`Gallery ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
            ))}
          </div>

          <div className="absolute -right-2 top-1/2 hidden -translate-y-1/2 flex-col gap-2 lg:flex xl:-right-16">
            {galleryImages.map((src, i) => (
              <div
                key={src}
                className="relative h-16 w-16 overflow-hidden border-2 border-brand-orange/50 transition-transform hover:scale-110 xl:h-20 xl:w-20"
              >
                <Image
                  src={src}
                  alt={`Gallery ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-dark to-transparent" />
    </section>
  );
}

function TrustBar() {
  return (
    <section className="border-y border-white/10 bg-brand-charcoal py-8">
      <div className="section-padding mx-auto max-w-7xl">
        <p className="heading-display mb-6 text-center text-xs tracking-[0.3em] text-white/50">
          Trusted by Top Brands & Networks
        </p>
        <div className="overflow-hidden">
          <div className="animate-marquee flex w-max gap-16">
            {[...BRANDS, ...BRANDS].map((brand, i) => (
              <span
                key={`${brand}-${i}`}
                className="heading-display whitespace-nowrap text-2xl text-white/40 transition-colors hover:text-white md:text-3xl"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsBar() {
  return (
    <section className="bg-brand-light py-8 sm:py-10">
      <div className="section-padding mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-6 sm:gap-6 md:grid-cols-3 lg:grid-cols-5 lg:gap-4">
        {STATS.map((stat, index) => (
          <div
            key={stat.label}
            className={`text-center ${index === STATS.length - 1 ? "col-span-2 md:col-span-1" : ""}`}
          >
            <p className="heading-display text-2xl text-brand-orange sm:text-3xl md:text-4xl">
              {stat.value}
            </p>
            <p className="mt-1 px-1 text-[10px] font-semibold uppercase leading-snug tracking-wide text-brand-dark/70 sm:text-xs sm:tracking-wider">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="section-padding mx-auto max-w-7xl py-12 sm:py-20">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="group relative aspect-video overflow-hidden rounded-sm">
          <Image
            src="/images/photo-3.png"
            alt="Christina Granville with basketball"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 transition-colors group-hover:bg-black/30">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-orange transition-transform group-hover:scale-110">
              <Play size={32} fill="white" className="ml-1 text-white" />
            </div>
            <p className="heading-display mt-4 text-sm tracking-widest text-white">
              Watch Christina&apos;s Official Reel
            </p>
          </div>
        </div>

        <div>
          <h2 className="heading-display text-3xl leading-tight text-white sm:text-4xl md:text-5xl">
            Athlete. Host.
            <br />
            Storyteller.{" "}
            <span className="text-brand-orange">Entrepreneur.</span>
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-white/70 md:text-base">
            Christina Granville is an athlete, actress, model, marketing
            specialist and host, originally from Clewiston, Florida. Known to
            many as the vibrant and outgoing &ldquo;Ms. Basketball,&rdquo; she
            received a full basketball scholarship to St. Leo University and
            played semi-professionally in the WUBA and B3 League.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/70 md:text-base">
            Since moving to Atlanta in 2013, Christina has hosted major events
            including The Essence Festival, NCAA Final Four, and NCAA Football
            Championship. Her mission: encourage everyone to keep hooping no
            matter your size, race, or age.
          </p>
          <OrangeButton href="#contact" className="mt-8">
            <Download size={16} /> View Media Kit
          </OrangeButton>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="section-padding mx-auto max-w-7xl py-12 sm:py-20">
      <div className="mb-12 text-center">
        <p className="heading-display text-xs tracking-[0.3em] text-brand-orange">
          What I Do
        </p>
        <h2 className="heading-display mt-2 text-4xl text-white md:text-5xl">
          Services
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {SERVICES.map((service) => (
          <div
            key={service.title}
            className="group relative min-h-[280px] overflow-hidden sm:min-h-[320px]"
          >
            <Image
              src={service.image}
              alt={service.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
            <div className="relative flex h-full flex-col justify-end p-5 sm:p-8">
              <span className="heading-display text-5xl text-brand-orange/30">
                {service.num}
              </span>
              <h3 className="heading-display mt-2 text-3xl text-white">
                {service.title}
              </h3>
              <ul className="mt-4 space-y-1">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-white/70 before:mr-2 before:text-brand-orange before:content-['•']"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="#contact"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wider text-brand-orange transition-colors hover:text-white"
              >
                Learn More <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function BrandsSection() {
  return (
    <section id="brands" className="bg-brand-charcoal py-12 sm:py-20">
      <div className="section-padding mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:items-start">
          <div>
            <p className="heading-display text-xs tracking-[0.3em] text-brand-orange">
              Collaborations
            </p>
            <h2 className="heading-display mt-2 text-4xl text-white md:text-5xl">
              Brand
              <br />
              Partnerships
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-white/70">
              From Nike to ESPN, Christina has partnered with top brands to
              create authentic, high-impact campaigns that resonate with
              basketball culture and beyond.
            </p>
            <OrangeButton href="#contact" className="mt-8">
              <Download size={16} /> View Partnership Deck
            </OrangeButton>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory lg:overflow-visible">
            {PARTNERSHIP_IMAGES.map((img, i) => (
              <div
                key={i}
                className="relative h-56 w-44 shrink-0 snap-start overflow-hidden sm:h-64 sm:w-48 md:h-80 md:w-64"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform hover:scale-105"
                  sizes="256px"
                />
              </div>
            ))}
          </div>
        </div>

        <div id="media" className="mt-16 overflow-hidden rounded-sm">
          <Image
            src="/images/as-seen-on.png"
            alt="As Seen On - Media appearances"
            width={1200}
            height={400}
            className="h-auto w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}

function ContentSection() {
  return (
    <section id="content" className="section-padding mx-auto max-w-7xl py-12 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-3">
        <div>
          <h3 className="heading-display text-2xl text-white">Latest Content</h3>
          <div className="mt-6 space-y-4">
            {CONTENT_ITEMS.map((item) => (
              <div
                key={item.title}
                className="group flex gap-4 border-b border-white/10 pb-4"
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white group-hover:text-brand-orange">
                    {item.title}
                  </p>
                  <p className="text-xs text-white/50">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="basketball" className="rounded-sm border border-white/10 bg-brand-gray p-8">
          <h3 className="heading-display text-2xl text-brand-orange">
            Ms. Basketball Live
          </h3>
          <p className="mt-2 text-sm text-white/70">
            The show bringing you courtside access, interviews, and the culture
            of basketball.
          </p>
          <div className="relative mt-6 aspect-video overflow-hidden">
            <Image
              src="/images/career.png"
              alt="Ms. Basketball Live"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
          </div>
          <OrangeButton href="#contact" className="mt-6 w-full justify-center">
            Listen / Watch <ArrowRight size={16} />
          </OrangeButton>
        </div>

        <div className="space-y-8">
          <div className="rounded-sm border border-white/10 bg-brand-gray p-8">
            <h3 className="heading-display text-2xl text-white">
              Team Ms. Basketball
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>✓ Exclusive content & behind-the-scenes</li>
              <li>✓ Early access to events</li>
              <li>✓ Merch discounts</li>
              <li>✓ Community access</li>
            </ul>
            <OrangeButton href="#contact" className="mt-6 w-full justify-center">
              Join Now <ArrowRight size={16} />
            </OrangeButton>
          </div>

          <div className="rounded-sm border border-brand-orange/30 bg-brand-orange/10 p-8">
            <h3 className="heading-display text-xl text-white">
              Join 25,000+ Fans
            </h3>
            <p className="mt-2 text-sm text-white/70">
              Get exclusive updates straight to your inbox.
            </p>
            <form className="mt-4 flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 border border-white/20 bg-brand-dark px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-brand-orange focus:outline-none"
              />
              <button
                type="submit"
                className="bg-brand-orange px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-orange-hover"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShopSection() {
  return (
    <section id="shop" className="bg-brand-charcoal py-12 sm:py-20">
      <div className="section-padding mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="heading-display text-xs tracking-[0.3em] text-brand-orange">
              Merch
            </p>
            <h2 className="heading-display mt-2 text-4xl text-white md:text-5xl">
              Shop the Collection
            </h2>
            <p className="mt-2 text-sm text-white/70">
              Rep the brand. Support the mission.
            </p>
          </div>
          <OrangeButton href="#contact">
            Shop Now <ArrowRight size={16} />
          </OrangeButton>
        </div>

        <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:gap-6">
          {SHOP_ITEMS.map((item) => (
            <div
              key={item.name}
              className="group w-44 shrink-0 snap-start border border-white/10 bg-brand-dark transition-colors hover:border-brand-orange/50 sm:w-48 md:w-56"
            >
              <div className="flex aspect-square items-center justify-center bg-brand-gray transition-colors group-hover:bg-brand-orange/10">
                <ShopProductIcon type={item.icon} />
              </div>
              <div className="p-4">
                <p className="text-sm font-semibold text-white">{item.name}</p>
                <p className="mt-1 text-brand-orange">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PreFooterCTA() {
  const items = [
    { label: "Events", icon: <Mic size={28} strokeWidth={1.5} /> },
    { label: "Media", icon: <MonitorPlay size={28} strokeWidth={1.5} /> },
    { label: "Brands", icon: <Handshake size={28} strokeWidth={1.5} /> },
    {
      label: "Camps",
      icon: (
        <ShopProductIcon
          type="ball"
          className="h-7 w-7 text-brand-orange transition-colors group-hover:text-white"
        />
      ),
    },
  ];

  return (
    <section className="border-y border-brand-orange/30 bg-brand-orange/10 py-10 sm:py-12">
      <div className="section-padding mx-auto max-w-7xl text-center">
        <h2 className="heading-display text-2xl text-white sm:text-3xl md:text-4xl">
          Ready to Work Together?
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-6 sm:mt-8 sm:flex sm:flex-wrap sm:justify-center md:gap-16">
          {items.map((item) => (
            <Link
              key={item.label}
              href="#contact"
              className="group flex flex-col items-center gap-3"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-brand-orange/30 bg-brand-dark/60 text-brand-orange transition-all group-hover:scale-110 group-hover:border-brand-orange group-hover:bg-brand-orange/20 group-hover:text-white">
                {item.icon}
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-white/70 group-hover:text-brand-orange">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="bg-brand-dark pt-12 pb-8 sm:pt-16">
      <div className="section-padding mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="heading-display text-xl text-white">
              Christina Granville
            </p>
            <p
              className="text-sm text-brand-orange"
              style={{ fontFamily: "var(--font-pacifico)" }}
            >
              Ms. Basketball
            </p>
            <p className="mt-4 text-sm text-white/50">
              The Face of Basketball Culture.
            </p>
          </div>

          <div>
            <p className="heading-display text-sm tracking-widest text-white">
              Quick Links
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link}
                  href={`#${link.toLowerCase().replace(/ /g, "-")}`}
                  className="text-sm text-white/50 transition-colors hover:text-brand-orange"
                >
                  {link}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="heading-display text-sm tracking-widest text-white">
              Follow
            </p>
            <div className="mt-4 flex gap-4">
              {[
                { label: "Instagram", href: "https://instagram.com/msbasketball1" },
                { label: "X", href: "https://twitter.com/msbasketball1" },
                { label: "YouTube", href: "https://youtube.com" },
                { label: "TikTok", href: "https://tiktok.com" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center border border-white/20 text-xs font-bold text-white/70 transition-colors hover:border-brand-orange hover:text-brand-orange"
                  aria-label={social.label}
                >
                  {social.label[0]}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="heading-display text-sm tracking-widest text-white">
              Let&apos;s Connect
            </p>
            <a
              href="mailto:MsBasketball1@Yahoo.com"
              className="mt-4 block text-sm text-brand-orange hover:underline"
            >
              MsBasketball1@Yahoo.com
            </a>
            <p className="mt-2 text-sm text-white/50">Atlanta, GA</p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Christina Granville. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="text-xs text-white/40 hover:text-brand-orange"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-xs text-white/40 hover:text-brand-orange"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <StatsBar />
        <AboutSection />
        <ServicesSection />
        <BrandsSection />
        <ContentSection />
        <ShopSection />
        <PreFooterCTA />
      </main>
      <Footer />
    </>
  );
}
