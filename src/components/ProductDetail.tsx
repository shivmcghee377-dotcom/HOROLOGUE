import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, Check, X } from 'lucide-react';
import {
  getCompanionTimepieces,
  type CollectionCategory,
  type EnquiryRecord,
  type Timepiece,
} from '../data/timepieces';
import { ImageWithFallback } from './ImageWithFallback';

interface ProductDetailProps {
  watch: Timepiece;
  onNavigateCatalogue: (category?: CollectionCategory | 'All') => void;
  onNavigateDetail: (ref: string) => void;
  onSubmitEnquiry: (record: Omit<EnquiryRecord, 'id' | 'createdAt'>) => EnquiryRecord;
}

export function ProductDetail({
  watch,
  onNavigateCatalogue,
  onNavigateDetail,
  onSubmitEnquiry,
}: ProductDetailProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedVariationId, setSelectedVariationId] = useState(watch.variations[0].id);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [lastSubmitted, setLastSubmitted] = useState<EnquiryRecord | null>(null);

  const enquiryPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedImageIndex(0);
    setSelectedVariationId(watch.variations[0].id);
    setEnquiryOpen(false);
    setLightboxOpen(false);
    setLastSubmitted(null);
    setFullName('');
    setEmail('');
  }, [watch.ref, watch.variations]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  const activeImage = watch.gallery[selectedImageIndex] || watch.gallery[0];
  const activeVariation =
    watch.variations.find((v) => v.id === selectedVariationId) || watch.variations[0];
  const companions = getCompanionTimepieces(watch.ref);

  const handleOpenEnquiry = () => {
    setEnquiryOpen(true);
    setTimeout(() => {
      enquiryPanelRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }, 50);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const saved = onSubmitEnquiry({
      fullName: fullName.trim(),
      email: email.trim(),
      timepieceRef: watch.ref,
      timepieceName: watch.name,
      variationName: activeVariation.name,
      indicativePrice: activeVariation.formattedPrice,
      source: 'detail',
    });
    setLastSubmitted(saved);
    setFullName('');
    setEmail('');
  };

  return (
    <>
      {/* Breadcrumb Bar */}
      <div className="border-b border-outline bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigateCatalogue('All')}
            className="inline-flex items-center gap-1.5 horologue-eyebrow uppercase text-on-surface-muted hover:text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>The Collection</span>
          </button>
          <span className="horologue-eyebrow text-on-surface-muted" aria-hidden="true">
            /
          </span>
          <button
            type="button"
            onClick={() => onNavigateCatalogue(watch.category)}
            className="horologue-eyebrow uppercase text-on-surface-muted hover:text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {watch.category}
          </button>
          <span className="horologue-eyebrow text-on-surface-muted" aria-hidden="true">
            /
          </span>
          <span className="horologue-eyebrow uppercase text-primary tabular-nums whitespace-nowrap shrink-0">
            REF. {watch.ref}
          </span>
        </div>
      </div>

      {/* Product Hero & Purchase Enquiry */}
      <section className="border-b border-outline bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Gallery */}
            <div className="lg:col-span-6 flex flex-col gap-4 lg:sticky lg:top-28">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Inspect ${watch.name} photograph full screen`}
                className="group block w-full border border-outline bg-surface-container aspect-[3/4] overflow-hidden cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ImageWithFallback
                  src={activeImage.url}
                  alt={activeImage.alt}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-400"
                  fallbackLabel={watch.ref}
                />
              </button>

              <div className="grid grid-cols-3 gap-4">
                {watch.gallery.map((img, idx) => {
                  const isActive = idx === selectedImageIndex;
                  return (
                    <button
                      key={`${watch.ref}-img-${idx}`}
                      type="button"
                      onClick={() => setSelectedImageIndex(idx)}
                      aria-label={`View ${img.label}`}
                      aria-pressed={isActive}
                      className={`border bg-surface-container aspect-[4/3] overflow-hidden transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                        isActive ? 'border-primary' : 'border-outline hover:border-primary'
                      }`}
                    >
                      <ImageWithFallback
                        src={img.url}
                        alt={img.alt}
                        className="w-full h-full object-cover"
                        fallbackLabel={img.label}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Identity, Variations, Enquiry */}
            <div className="lg:col-span-6 flex flex-col gap-8">
              <div className="flex flex-col gap-2 pb-6 border-b border-outline">
                <div className="flex items-center justify-between gap-4">
                  <span className="horologue-eyebrow uppercase text-primary">
                    {watch.collectionTitle}
                  </span>
                  <span className="horologue-eyebrow uppercase text-on-surface-muted tabular-nums">
                    REF. {watch.ref}
                  </span>
                </div>
                <h1 className="font-display text-[32px] md:text-[48px] leading-[1.12] tracking-[-0.015em] text-on-surface text-balance">
                  {watch.name}
                </h1>
                <div className="pt-2 flex flex-col gap-1">
                  <span className="font-headline text-[24px] leading-8 text-primary tabular-nums">
                    {activeVariation.formattedPrice}
                  </span>
                  <span className="text-[13px] leading-5 text-on-surface-muted">
                    Indicative price, excluding local taxes · Available by private allocation
                  </span>
                </div>
              </div>

              <p className="font-body text-[16px] leading-[26px] font-light text-on-surface-muted text-pretty">
                {watch.description}
              </p>

              {/* Variations */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="horologue-eyebrow uppercase text-on-surface">
                    Available Variations
                  </span>
                  <span className="text-[13px] leading-5 text-primary">
                    {activeVariation.name}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {watch.variations.map((variation) => {
                    const isSelected = variation.id === activeVariation.id;
                    return (
                      <button
                        key={variation.id}
                        type="button"
                        onClick={() => setSelectedVariationId(variation.id)}
                        aria-pressed={isSelected}
                        className={`text-left bg-surface-container border p-4 flex items-center justify-between gap-4 transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                          isSelected ? 'border-primary' : 'border-outline hover:border-primary'
                        }`}
                      >
                        <div className="flex flex-col gap-1">
                          <span className="text-[14px] leading-[22px] text-on-surface">
                            {variation.name}
                          </span>
                          <span className="text-[13px] leading-5 text-on-surface-muted">
                            {variation.strapAndClasp}
                          </span>
                        </div>
                        <span className="text-[14px] leading-[22px] text-primary tabular-nums shrink-0">
                          {variation.formattedPrice}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Enquiry CTA (No Cart / No Checkout) */}
              <div className="flex flex-col gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleOpenEnquiry}
                  className="w-full inline-flex items-center justify-center px-8 py-4 bg-primary text-on-primary border border-primary hover:bg-porcelain-white hover:border-porcelain-white transition-colors duration-150 horologue-cta-label uppercase cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Submit Purchase Enquiry
                </button>
                <span className="text-[13px] leading-5 text-on-surface-muted text-center">
                  Direct consultation with our Geneva horological concierge · No online payment
                </span>
              </div>

              {/* Inline Private Enquiry Panel */}
              {enquiryOpen && (
                <div
                  ref={enquiryPanelRef}
                  className="border border-primary bg-surface-container p-6"
                >
                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-outline mb-4">
                    <span className="horologue-eyebrow uppercase text-primary tabular-nums">
                      Private Allocation Enquiry · REF. {watch.ref}
                    </span>
                    <button
                      type="button"
                      onClick={() => setEnquiryOpen(false)}
                      aria-label="Close enquiry panel"
                      className="text-on-surface-muted hover:text-on-surface transition-colors cursor-pointer"
                    >
                      <X size={18} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mb-4 pb-4 border-b border-outline flex flex-wrap items-center justify-between gap-2 text-[13px] leading-5">
                    <span className="text-on-surface-muted">{activeVariation.name}</span>
                    <span className="text-primary tabular-nums">
                      {activeVariation.formattedPrice}
                    </span>
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="horologue-eyebrow uppercase text-on-surface">
                        Full Name
                      </span>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Henri de Montmollin"
                        className="w-full bg-surface text-on-surface placeholder-slate-grey border border-outline focus:border-primary focus:outline-none px-4 py-2.5 text-[14px] leading-[22px]"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="horologue-eyebrow uppercase text-on-surface">
                        Email Address
                      </span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="client@domain.ch"
                        className="w-full bg-surface text-on-surface placeholder-slate-grey border border-outline focus:border-primary focus:outline-none px-4 py-2.5 text-[14px] leading-[22px]"
                      />
                    </label>
                    <button
                      type="submit"
                      className="w-full py-3.5 bg-primary text-on-primary horologue-cta-label uppercase hover:bg-porcelain-white transition-colors duration-150 cursor-pointer"
                    >
                      Confirm Enquiry Request
                    </button>

                    {lastSubmitted && (
                      <div
                        role="status"
                        aria-live="polite"
                        className="border border-success/60 bg-surface p-3.5 flex items-start gap-2.5"
                      >
                        <Check
                          size={16}
                          className="text-success shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="text-[13px] leading-5 text-on-surface">
                          Enquiry received for REF. {watch.ref} (
                          <span className="tabular-nums">{lastSubmitted.id}</span>). Our concierge will contact {lastSubmitted.email} shortly.
                        </span>
                      </div>
                    )}
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="border-b border-outline bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-20">
          <div className="flex flex-col gap-2 pb-8 border-b border-outline">
            <span className="horologue-eyebrow uppercase text-primary">
              Calibre & Architecture
            </span>
            <h2 className="font-headline text-[28px] md:text-[36px] leading-[1.2] tracking-[-0.01em] text-on-surface">
              Technical Specifications
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
            {watch.specs.map((spec) => (
              <div
                key={spec.label}
                className="border-b border-outline py-6 flex items-baseline justify-between gap-4"
              >
                <span className="horologue-eyebrow uppercase text-on-surface-muted shrink-0">
                  {spec.label}
                </span>
                <span className="text-[14px] leading-[22px] text-on-surface text-right tabular-nums">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Companion References */}
      <section className="bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-outline">
            <div className="flex flex-col gap-2">
              <span className="horologue-eyebrow uppercase text-primary">
                From the Manufacture
              </span>
              <h2 className="font-headline text-[28px] md:text-[36px] leading-[1.2] tracking-[-0.01em] text-on-surface">
                Companion References
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateCatalogue('All')}
              className="horologue-eyebrow uppercase text-primary hover:text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              View All Timepieces
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 items-stretch">
            {companions.map((item) => (
              <button
                key={item.ref}
                type="button"
                onClick={() => onNavigateDetail(item.ref)}
                className="group text-left bg-surface-container border border-outline hover:border-primary p-6 flex flex-col justify-between gap-4 transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <div className="flex flex-col gap-4 w-full">
                  <div className="w-full aspect-[3/4] bg-surface border border-outline-subtle overflow-hidden">
                    <ImageWithFallback
                      src={item.primaryImage}
                      alt={`${item.name} REF. ${item.ref}`}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-400"
                      fallbackLabel={item.ref}
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="horologue-eyebrow uppercase text-on-surface-muted tabular-nums">
                      REF. {item.ref}
                    </span>
                    <h3 className="font-headline text-[20px] leading-7 text-on-surface group-hover:text-primary transition-colors duration-150">
                      {item.name}
                    </h3>
                  </div>
                </div>
                <span className="w-full text-[14px] leading-[22px] text-primary tabular-nums pt-3 border-t border-outline">
                  {item.formattedPrice}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* High-Resolution Image Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${watch.name} — ${activeImage.label}`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-obsidian-black/95 flex items-center justify-center p-6 md:p-12"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close inspection view"
            className="absolute top-6 right-6 w-11 h-11 border border-outline bg-surface-container text-on-surface hover:border-primary inline-flex items-center justify-center cursor-pointer"
          >
            <X size={20} aria-hidden="true" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full max-h-[85vh] flex flex-col gap-3"
          >
            <div className="border border-outline bg-surface-container overflow-hidden max-h-[78vh]">
              <ImageWithFallback
                src={activeImage.url}
                alt={activeImage.alt}
                className="w-full h-full max-h-[78vh] object-contain"
                fallbackLabel={watch.ref}
              />
            </div>
            <div className="flex items-center justify-between text-[13px] leading-5 text-on-surface-muted">
              <span>
                {watch.name} · REF. {watch.ref}
              </span>
              <span className="horologue-eyebrow uppercase text-primary">
                {activeImage.label}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
