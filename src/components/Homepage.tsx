import { useState, type FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  COLLECTION_CHAPTERS,
  CRAFT_PILLARS,
  STITCH_IMAGES,
  TIMEPIECES,
  type CollectionCategory,
  type EnquiryRecord,
} from '../data/timepieces';
import { ImageWithFallback } from './ImageWithFallback';

interface HomepageProps {
  onNavigateCatalogue: (category?: CollectionCategory | 'All') => void;
  onNavigateDetail: (ref: string) => void;
  onSubmitEnquiry: (record: Omit<EnquiryRecord, 'id' | 'createdAt'>) => EnquiryRecord;
}

export function Homepage({
  onNavigateCatalogue,
  onNavigateDetail,
  onSubmitEnquiry,
}: HomepageProps) {
  const featuredWatches = TIMEPIECES.filter((w) => w.featuredOnHome);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedRef, setSelectedRef] = useState('HR-104');
  const [notes, setNotes] = useState('');
  const [lastSubmitted, setLastSubmitted] = useState<EnquiryRecord | null>(null);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const matched = TIMEPIECES.find((w) => w.ref === selectedRef);
    const saved = onSubmitEnquiry({
      fullName: fullName.trim(),
      email: email.trim(),
      timepieceRef: selectedRef,
      timepieceName: matched ? matched.name : 'General Collection Consultation',
      indicativePrice: matched?.formattedPrice,
      notes: notes.trim() || undefined,
      source: 'homepage',
    });
    setLastSubmitted(saved);
    setFullName('');
    setEmail('');
    setNotes('');
  };

  return (
    <>
      {/* 1. Cinematic Hero Section */}
      <section className="border-b border-outline bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-6 order-2 lg:order-1">
              <span className="horologue-eyebrow uppercase text-primary">
                Geneva · Haute Horlogerie
              </span>
              <h1 className="font-display text-[38px] leading-[1.08] md:text-[62px] md:leading-[1.08] tracking-[-0.015em] text-on-surface uppercase text-balance">
                Time is your signature.
              </h1>
              <p className="font-body text-[16px] leading-[26px] font-light text-on-surface-muted max-w-[52ch] text-pretty">
                Discover exceptional timepieces defined by precision, craftsmanship and timeless design.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigateCatalogue('All')}
                  className="inline-flex items-center justify-center px-8 py-4 bg-primary text-on-primary border border-primary hover:bg-porcelain-white hover:border-porcelain-white transition-colors duration-150 horologue-cta-label uppercase whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Explore the Collection
                </button>
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-on-surface border border-outline hover:border-primary hover:bg-surface-container transition-colors duration-150 horologue-cta-label uppercase whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Private Enquiry
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="border border-outline bg-surface-container overflow-hidden aspect-[16/10] lg:aspect-[4/3]">
                <ImageWithFallback
                  src={STITCH_IMAGES.heroTimepiece}
                  alt="HOROLOGUE platinum mechanical timepiece on dark obsidian slate"
                  fallbackLabel="HR-104"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Collections */}
      <section id="collections" className="border-b border-outline bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-outline">
            <div className="flex flex-col gap-2">
              <span className="horologue-eyebrow uppercase text-primary">
                Curated Chapters
              </span>
              <h2 className="font-headline text-[28px] md:text-[36px] leading-[1.2] tracking-[-0.01em] text-on-surface">
                Featured Collections
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateCatalogue('All')}
              className="inline-flex items-center gap-2 horologue-eyebrow uppercase text-primary hover:text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>View Full Catalogue</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 items-stretch">
            {COLLECTION_CHAPTERS.map((chapter) => (
              <button
                key={chapter.category}
                type="button"
                onClick={() => onNavigateCatalogue(chapter.category)}
                className="group text-left bg-surface-container text-on-surface-container border border-outline hover:border-primary p-6 flex flex-col justify-between gap-6 transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <div className="flex flex-col gap-6 w-full">
                  <div className="w-full aspect-[3/4] bg-surface border border-outline-subtle overflow-hidden">
                    <ImageWithFallback
                      src={chapter.image}
                      alt={chapter.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-400"
                      fallbackLabel={chapter.category}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="horologue-eyebrow uppercase text-primary">
                      {chapter.chapter}
                    </span>
                    <h3 className="font-headline text-[24px] leading-8 text-on-surface-container group-hover:text-primary transition-colors duration-150">
                      {chapter.title}
                    </h3>
                    <p className="text-[14px] leading-[22px] text-on-surface-muted text-pretty">
                      {chapter.description}
                    </p>
                  </div>
                </div>
                <div className="w-full pt-4 border-t border-outline flex items-center justify-between">
                  <span className="horologue-eyebrow uppercase text-on-surface">
                    {chapter.ctaLabel}
                  </span>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="text-primary transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Timepieces */}
      <section className="border-b border-outline bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-outline">
            <div className="flex flex-col gap-2">
              <span className="horologue-eyebrow uppercase text-primary">
                Selected References
              </span>
              <h2 className="font-headline text-[28px] md:text-[36px] leading-[1.2] tracking-[-0.01em] text-on-surface">
                Featured Timepieces
              </h2>
            </div>
            <span className="text-[13px] leading-5 text-on-surface-muted">
              Indicative prices in Swiss Francs (CHF) · Private allocation only
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8 items-stretch">
            {featuredWatches.map((watch) => (
              <button
                key={watch.ref}
                type="button"
                onClick={() => onNavigateDetail(watch.ref)}
                className="group text-left bg-surface-container text-on-surface-container border border-outline hover:border-primary p-6 flex flex-col justify-between gap-4 transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <div className="flex flex-col gap-4 w-full">
                  <div className="w-full aspect-[3/4] bg-surface border border-outline-subtle overflow-hidden">
                    <ImageWithFallback
                      src={watch.primaryImage}
                      alt={`${watch.name} REF. ${watch.ref}`}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-400"
                      fallbackLabel={watch.ref}
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="horologue-eyebrow uppercase text-on-surface-muted tabular-nums">
                      REF. {watch.ref}
                    </span>
                    <h3 className="font-headline text-[20px] leading-7 text-on-surface-container group-hover:text-primary transition-colors duration-150">
                      {watch.name}
                    </h3>
                  </div>
                </div>
                <div className="w-full pt-4 border-t border-outline flex items-center justify-between">
                  <span className="text-[14px] leading-[22px] text-primary tabular-nums">
                    {watch.formattedPrice}
                  </span>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="text-on-surface-muted group-hover:text-primary transition-all duration-150 group-hover:translate-x-0.5"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Brand Philosophy (Porcelain Editorial Surface) */}
      <section
        id="our-story"
        className="border-b border-outline bg-surface-editorial text-on-surface-editorial"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-24 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="horologue-eyebrow uppercase text-gunmetal">
                Our Philosophy
              </span>
              <h2 className="font-display text-[32px] md:text-[48px] leading-[1.12] tracking-[-0.015em] text-on-surface-editorial uppercase text-balance">
                Beyond the measure of time.
              </h2>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              <p className="text-[16px] leading-[26px] font-light text-on-surface-editorial max-w-[64ch] text-pretty">
                At HOROLOGUE, a timepiece is never merely an instrument of hours and minutes. Each calibre is conceived as an architectural monument in miniature—engineered to endure generations with quiet authority.
              </p>
              <p className="text-[14px] leading-[22px] text-gunmetal max-w-[64ch] text-pretty">
                Working in limited annual allocations from our Geneva manufacture, our master watchmakers unite centuries-old hand finishing with contemporary metallurgical precision. Every bridge, bevel, and dial is executed without compromise.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-6 mt-2 border-t border-platinum-silver">
                <div className="flex flex-col gap-1">
                  <span className="font-headline text-[26px] md:text-[36px] leading-tight text-on-surface-editorial tabular-nums">
                    1884
                  </span>
                  <span className="horologue-eyebrow uppercase text-gunmetal">
                    Geneva Founding
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-headline text-[26px] md:text-[36px] leading-tight text-on-surface-editorial tabular-nums">
                    340+
                  </span>
                  <span className="horologue-eyebrow uppercase text-gunmetal">
                    Hours Per Calibre
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-headline text-[26px] md:text-[36px] leading-tight text-on-surface-editorial tabular-nums">
                    950
                  </span>
                  <span className="horologue-eyebrow uppercase text-gunmetal">
                    Platinum Standard
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Craft */}
      <section id="our-craft" className="border-b border-outline bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-20">
          <div className="flex flex-col gap-2 pb-8">
            <span className="horologue-eyebrow uppercase text-primary">
              The Manufacture
            </span>
            <h2 className="font-headline text-[28px] md:text-[36px] leading-[1.2] tracking-[-0.01em] text-on-surface">
              Our Craft
            </h2>
          </div>

          <div className="border border-outline bg-surface-container overflow-hidden aspect-[16/9] mb-8">
            <ImageWithFallback
              src={STITCH_IMAGES.craftMovement}
              alt="Macro view of HOROLOGUE hand-finished Swiss mechanical movement with Côtes de Genève and ruby jewels"
              fallbackLabel="Calibre Manufacture"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {CRAFT_PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                className="bg-surface-container border border-outline p-6 flex flex-col gap-2"
              >
                <span className="horologue-eyebrow uppercase text-primary">
                  {pillar.kicker}
                </span>
                <h3 className="font-headline text-[20px] leading-7 text-on-surface-container">
                  {pillar.title}
                </h3>
                <p className="text-[13px] leading-5 text-on-surface-muted text-pretty">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact & Private Enquiry */}
      <section id="contact" className="bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="horologue-eyebrow uppercase text-primary">
                  Geneva Salon
                </span>
                <h2 className="font-headline text-[28px] md:text-[36px] leading-[1.2] tracking-[-0.01em] text-on-surface">
                  Private Enquiry
                </h2>
              </div>
              <p className="text-[14px] leading-[22px] text-on-surface-muted max-w-[52ch] text-pretty">
                HOROLOGUE timepieces are presented exclusively through private consultation. Submit an enquiry to request allocation availability or schedule a viewing at our Geneva salon.
              </p>

              <div className="border-t border-outline pt-6 flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <span className="horologue-eyebrow uppercase text-primary">
                    Salon Address
                  </span>
                  <span className="text-[14px] leading-[22px] text-on-surface">
                    Rue du Rhône 42, 1204 Genève, Switzerland
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="horologue-eyebrow uppercase text-primary">
                    Private Concierge
                  </span>
                  <span className="text-[14px] leading-[22px] text-on-surface tabular-nums">
                    +41 22 819 04 00 · concierge@horologue.ch
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="horologue-eyebrow uppercase text-primary">
                    Hours
                  </span>
                  <span className="text-[14px] leading-[22px] text-on-surface-muted">
                    Monday – Saturday, 10:00 – 18:30 CET (By Appointment)
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-surface-container border border-outline p-6 md:p-8">
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <label className="flex flex-col gap-2">
                    <span className="horologue-eyebrow uppercase text-on-surface">
                      Full Name
                    </span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Henri de Montmollin"
                      className="w-full bg-surface text-on-surface placeholder-slate-grey border border-outline focus:border-primary focus:outline-none px-4 py-3.5 text-[14px] leading-[22px] transition-colors duration-150"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="horologue-eyebrow uppercase text-on-surface">
                      Email Address
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="client@domain.ch"
                      className="w-full bg-surface text-on-surface placeholder-slate-grey border border-outline focus:border-primary focus:outline-none px-4 py-3.5 text-[14px] leading-[22px] transition-colors duration-150"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="horologue-eyebrow uppercase text-on-surface">
                    Timepiece of Interest
                  </span>
                  <select
                    value={selectedRef}
                    onChange={(e) => setSelectedRef(e.target.value)}
                    className="w-full bg-surface text-on-surface border border-outline focus:border-primary focus:outline-none px-4 py-3.5 text-[14px] leading-[22px] transition-colors duration-150 cursor-pointer"
                  >
                    {TIMEPIECES.map((watch) => (
                      <option key={watch.ref} value={watch.ref}>
                        REF. {watch.ref} — {watch.name} ({watch.formattedPrice})
                      </option>
                    ))}
                    <option value="GENERAL">General Collection Consultation</option>
                  </select>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="horologue-eyebrow uppercase text-on-surface">
                    Enquiry Notes
                  </span>
                  <textarea
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your preferred salon, city, or specific questions regarding calibre allocation..."
                    className="w-full bg-surface text-on-surface placeholder-slate-grey border border-outline focus:border-primary focus:outline-none px-4 py-3.5 text-[14px] leading-[22px] transition-colors duration-150"
                  />
                </label>

                <div className="flex flex-col gap-4 pt-2">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-8 py-4 bg-primary text-on-primary border border-primary hover:bg-porcelain-white hover:border-porcelain-white transition-colors duration-150 horologue-cta-label uppercase whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      Submit Private Enquiry
                    </button>
                  </div>

                  {lastSubmitted && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="border border-success/60 bg-surface p-4 flex items-start gap-3"
                    >
                      <Check
                        size={16}
                        className="text-success shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-1">
                        <span className="text-[13px] leading-5 text-on-surface">
                          Private enquiry registered for{' '}
                          <strong className="font-medium">
                            {lastSubmitted.timepieceName}
                          </strong>{' '}
                          (<span className="tabular-nums">{lastSubmitted.id}</span>).
                        </span>
                        <span className="text-[13px] leading-5 text-on-surface-muted">
                          Our Geneva concierge will respond to {lastSubmitted.email} within 24 hours.
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
