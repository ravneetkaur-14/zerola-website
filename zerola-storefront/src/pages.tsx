import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Heart,
  Sparkles,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  CATALOG,
  CATEGORY_TILES,
  CategorySlug,
  EDITORIAL_GALLERY,
  HERO_STILL_LIFE,
  Product,
  ProductVariant,
  StorefrontFilterBrand,
  formatInr,
} from './catalog';
import { ActiveRoute, FilterToolbar, ProductCard } from './components';
import {
  useParallaxOffset,
  usePrefersReducedMotion,
  useRevealOnScroll,
  useScrollProgress,
} from './hooks';

interface HomePageProps {
  onNavigate: (route: ActiveRoute) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToBag: (product: Product, variant: ProductVariant) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  wishlistIds,
  onToggleWishlist,
  onAddToBag,
}) => {
  const reducedMotion = usePrefersReducedMotion();

  // Top editorial scroll gauge across the page
  const pageContainerRef = useRef<HTMLDivElement | null>(null);
  const pageScrollProgress = useScrollProgress(pageContainerRef);
  const heroVisualRef = useRef<HTMLDivElement | null>(null);
  const heroParallaxPx = useParallaxOffset(heroVisualRef, 24);

  // 4. The Designer Edit state
  const [editBrand, setEditBrand] = useState<'All' | StorefrontFilterBrand>('All');
  const designerBags = CATALOG.filter((p) => {
    if (p.category !== 'designer-bags') return false;
    if (editBrand === 'All') return true;
    return p.filterBrand === editBrand;
  });

  // 5. Signature Scents scroll sequence state
  const scentSectionRef = useRef<HTMLElement | null>(null);
  const scrollProgress = useScrollProgress(scentSectionRef);
  const [selectedScentIdx, setSelectedScentIdx] = useState(0);
  const [manualNoteStage, setManualNoteStage] = useState<number | null>(null);

  const scentProducts = CATALOG.filter((p) => p.category === 'perfumes');
  const activeScent = scentProducts[selectedScentIdx] ?? scentProducts[0];

  // Determine note reveal stage: Top (0), Heart (1), Base (2)
  const computedStage = reducedMotion
    ? 2
    : manualNoteStage !== null
      ? manualNoteStage
      : scrollProgress < 0.28
        ? 0
        : scrollProgress < 0.62
          ? 1
          : 2;

  const capLiftPx = reducedMotion ? 32 : Math.round(10 + scrollProgress * 30);
  const capTiltDeg = reducedMotion ? -14 : Math.round(-3 + scrollProgress * -13);
  const mistScale = reducedMotion ? 1.25 : Number((0.85 + scrollProgress * 0.45).toFixed(2));
  const mistOpacity = reducedMotion ? 0.55 : Number((0.15 + scrollProgress * 0.45).toFixed(2));

  // 6. The Beauty Edit state
  const beautyProducts = CATALOG.filter((p) => p.category === 'makeup');
  const [beautyProductId, setBeautyProductId] = useState<string>(beautyProducts[0]?.id ?? '');
  const activeBeautyProduct =
    beautyProducts.find((p) => p.id === beautyProductId) ?? beautyProducts[0];
  const [beautyVariantIdx, setBeautyVariantIdx] = useState(0);
  const activeBeautyVariant =
    activeBeautyProduct.variants[beautyVariantIdx] ?? activeBeautyProduct.variants[0];

  const handleSelectBeautyProduct = (prod: Product) => {
    setBeautyProductId(prod.id);
    setBeautyVariantIdx(0);
  };

  // Editorial reveals
  const tilesReveal = useRevealOnScroll();
  const bagsReveal = useRevealOnScroll();
  const beautyReveal = useRevealOnScroll();
  const galleryReveal = useRevealOnScroll();

  const go = (route: ActiveRoute) => {
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main ref={pageContainerRef} className="relative">
      {/* Editorial Scroll Progress Hairline */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-16 left-0 z-30 h-[2px] w-full bg-[#241A1A]/5 sm:top-20"
        >
          <div
            className="h-full bg-gradient-to-r from-[#651D35] via-[#9E3556] to-[#651D35] transition-transform duration-150 ease-out"
            style={{
              transform: `scaleX(${Math.max(0.02, pageScrollProgress)})`,
              transformOrigin: 'left center',
            }}
          />
        </div>
      )}

      {/* 2. SPLIT HERO */}
      <section
        aria-label="Hero showcase"
        className="mx-auto max-w-[1440px] px-4 pt-6 pb-14 sm:px-8 sm:pt-10 lg:px-12 lg:pt-12 lg:pb-20"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Typography Column */}
          <div className="lg:col-span-6">
            <div className="animate-hero-rise inline-flex items-center gap-2 rounded-full border border-[#651D35]/25 bg-[#E9C5CA]/35 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#651D35]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Zerola · Curated Editorial Edit</span>
            </div>

            <h1 className="font-editorial animate-hero-rise-delay-1 mt-5 text-6xl leading-[0.94] tracking-[-0.02em] text-[#651D35] sm:text-7xl xl:text-[5.75rem]">
              Beauty. Bags. Signature Scents.
            </h1>

            <p className="animate-hero-rise-delay-2 mt-6 max-w-lg text-sm leading-relaxed text-[#241A1A]/80 sm:text-base">
              An intimate edit of structured leather bags, luminous lip and complexion pigments,
              and expressive eau de parfums from Saint Laurent, YSL Beauty, Gucci, and Gucci Beauty.
            </p>

            <div className="animate-hero-rise-delay-2 mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => go({ page: 'collection', category: 'the-edit' })}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#651D35] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF5EE] transition duration-300 hover:-translate-y-0.5 hover:bg-[#241A1A] hover:shadow-md"
              >
                <span>Explore the Collection</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <a
                href="#signature-scents"
                className="inline-flex items-center gap-2 rounded-full border border-[#241A1A]/25 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#241A1A] transition duration-300 hover:-translate-y-0.5 hover:border-[#651D35] hover:bg-[#E9C5CA]/35 hover:text-[#651D35]"
              >
                <span>Find Your Signature Scent</span>
              </a>
            </div>
          </div>

          {/* Right Blush Satin Still Life with Scroll Parallax */}
          <div ref={heroVisualRef} className="lg:col-span-6">
            <div
              style={{
                transform: reducedMotion ? undefined : `translate3d(0, ${heroParallaxPx}px, 0)`,
              }}
              className="relative overflow-hidden border border-[#241A1A]/15 bg-[#E9C5CA] shadow-sm transition-transform duration-300 ease-out"
            >
              <div className="aspect-[4/5] w-full overflow-hidden sm:aspect-[5/5]">
                <img
                  src={HERO_STILL_LIFE.image}
                  alt={HERO_STILL_LIFE.alt}
                  width={900}
                  height={900}
                  className={`h-full w-full object-cover transition duration-700 hover:scale-[1.03] ${
                    reducedMotion ? '' : 'animate-still-life-float'
                  }`}
                />
              </div>

              {/* Tactile Blush Satin Overlay Strip */}
              <div className="grid grid-cols-2 border-t border-[#241A1A]/15 bg-[#E9C5CA]/92">
                <button
                  type="button"
                  onClick={() =>
                    go({ page: 'product', slug: 'saint-laurent-le-5-a-7-supple-small' })
                  }
                  className="flex items-center gap-3 border-r border-[#241A1A]/15 p-3.5 text-left transition duration-300 hover:bg-[#FAF5EE]/75"
                >
                  <img
                    src={HERO_STILL_LIFE.secondaryImage}
                    alt={HERO_STILL_LIFE.secondaryAlt}
                    width={52}
                    height={52}
                    className="h-12 w-12 shrink-0 object-cover transition duration-500 hover:scale-105"
                  />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#651D35]">
                      Structured Bag
                    </p>
                    <p className="font-editorial text-lg leading-tight text-[#241A1A]">
                      Le 5 à 7 Supple
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    go({ page: 'product', slug: 'ysl-beauty-libre-eau-de-parfum' })
                  }
                  className="group/cta flex items-center justify-between p-3.5 text-left transition duration-300 hover:bg-[#FAF5EE]/75"
                >
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#651D35]">
                      Signature Flacon
                    </p>
                    <p className="font-editorial text-lg leading-tight text-[#241A1A]">
                      Libre EDP
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#651D35] transition-transform duration-300 group-hover/cta:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THREE EDITORIAL CATEGORY TILES */}
      <section
        ref={tilesReveal.ref}
        aria-labelledby="categories-heading"
        className={`mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:px-12 transition-all duration-700 ease-out ${
          tilesReveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[#241A1A]/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#651D35]">
              Editorial Departments
            </p>
            <h2
              id="categories-heading"
              className="font-editorial mt-1 text-4xl text-[#241A1A] sm:text-5xl"
            >
              Three Signature Worlds
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#241A1A]/70">
            Select a department to explore verified models, shades, and India pricing.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CATEGORY_TILES.map((tile, index) => (
            <button
              key={tile.slug}
              type="button"
              onClick={() => go({ page: 'collection', category: tile.slug })}
              style={{
                transitionDelay: reducedMotion ? '0ms' : `${index * 90}ms`,
              }}
              className={`group relative flex flex-col justify-between overflow-hidden border border-[#241A1A]/15 bg-[#FAF5EE] text-left transition-all duration-500 hover:-translate-y-1 hover:border-[#651D35] hover:shadow-md ${
                tilesReveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#E9C5CA]/30">
                <img
                  src={tile.image}
                  alt={tile.alt}
                  width={600}
                  height={750}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#651D35]">
                    {tile.eyebrow}
                  </p>
                  <h3 className="font-editorial mt-1 text-3xl text-[#241A1A] transition-colors group-hover:text-[#651D35]">
                    {tile.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#241A1A]/75">{tile.blurb}</p>
                </div>
                <div className="mt-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-[#651D35]">
                  <span>Enter {tile.title}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. THE DESIGNER EDIT (Saint Laurent & Gucci Filters + Handbag Grid) */}
      <section
        ref={bagsReveal.ref}
        id="designer-edit"
        aria-labelledby="designer-edit-heading"
        className={`mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:px-12 transition-all duration-700 ease-out ${
          bagsReveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#651D35]">
              Leather & Silhouette
            </p>
            <h2
              id="designer-edit-heading"
              className="font-editorial mt-1 text-4xl text-[#241A1A] sm:text-6xl"
            >
              The Designer Edit
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter Designer Edit by house"
          >
            {(['All', 'Saint Laurent', 'Gucci'] as const).map((brand) => {
              const active = editBrand === brand;
              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() => setEditBrand(brand)}
                  aria-pressed={active}
                  className={`rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.15em] transition duration-300 ${
                    active
                      ? 'bg-[#651D35] text-[#FAF5EE] shadow-xs'
                      : 'border border-[#241A1A]/20 text-[#241A1A] hover:-translate-y-0.5 hover:border-[#651D35] hover:text-[#651D35]'
                  }`}
                >
                  {brand === 'All' ? 'All Bags' : brand}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {designerBags.map((bag, idx) => (
            <div
              key={bag.id}
              style={{
                transitionDelay: reducedMotion ? '0ms' : `${idx * 75}ms`,
              }}
              className={`transition-all duration-500 ${
                bagsReveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
              }`}
            >
              <ProductCard
                product={bag}
                isWishlisted={wishlistIds.includes(bag.id)}
                onToggleWishlist={onToggleWishlist}
                onOpenProduct={(slug) => go({ page: 'product', slug })}
                onQuickAdd={onAddToBag}
              />
            </div>
          ))}
        </div>
      </section>

      {/* 5. SIGNATURE SCENTS SCROLL SEQUENCE */}
      <section
        ref={scentSectionRef}
        id="signature-scents"
        aria-labelledby="signature-scents-heading"
        className="my-10 border-y border-[#241A1A]/15 bg-[#E9C5CA]/30 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#651D35]">
                Scroll-Driven Olfactory Study
              </p>
              <h2
                id="signature-scents-heading"
                className="font-editorial mt-1 text-4xl text-[#241A1A] sm:text-6xl"
              >
                Signature Scents
              </h2>
            </div>

            {/* Perfume Selector */}
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Choose signature fragrance"
            >
              {scentProducts.map((scent, idx) => {
                const active = idx === selectedScentIdx;
                return (
                  <button
                    key={scent.id}
                    type="button"
                    onClick={() => {
                      setSelectedScentIdx(idx);
                      setManualNoteStage(null);
                    }}
                    aria-pressed={active}
                    className={`rounded-full px-4 py-2 text-xs transition duration-300 ${
                      active
                        ? 'bg-[#651D35] font-medium text-[#FAF5EE] shadow-xs'
                        : 'border border-[#241A1A]/20 bg-[#FAF5EE] text-[#241A1A] hover:-translate-y-0.5 hover:border-[#651D35]'
                    }`}
                  >
                    {scent.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left: Interactive Cap Lift Flacon Visual */}
            <div className="relative flex flex-col items-center justify-center overflow-hidden border border-[#241A1A]/15 bg-[#FAF5EE] p-8 sm:p-10 lg:col-span-5">
              {/* Soft Scent Aura Ring */}
              <div
                aria-hidden="true"
                style={{
                  transform: `scale(${mistScale})`,
                  opacity: mistOpacity,
                }}
                className="pointer-events-none absolute top-14 h-44 w-44 rounded-full bg-radial from-[#E9C5CA] via-[#E9C5CA]/40 to-transparent blur-xl transition-transform duration-300 ease-out"
              />

              <div className="relative flex flex-col items-center">
                {/* Lifted Perfume Cap */}
                <div
                  aria-hidden="true"
                  style={{
                    transform: `translate3d(4px, ${-capLiftPx}px, 0) rotate(${capTiltDeg}deg)`,
                  }}
                  className="z-10 mb-[-6px] h-11 w-20 rounded-t-md border border-[#241A1A]/25 bg-gradient-to-b from-[#651D35] to-[#241A1A] shadow-md transition-transform duration-300 ease-out"
                />

                {/* Flacon Body */}
                <div className="relative aspect-[4/5] w-56 overflow-hidden border border-[#241A1A]/20 bg-[#E9C5CA]/30 sm:w-64">
                  <img
                    src={activeScent.variants[0].image}
                    alt={activeScent.variants[0].alt}
                    width={420}
                    height={525}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500"
                  />
                </div>
              </div>

              <div className="mt-6 text-center">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#651D35]">
                  {activeScent.brand}
                </p>
                <h3 className="font-editorial mt-1 text-3xl text-[#241A1A]">{activeScent.name}</h3>
                <p className="mt-1 text-xs text-[#241A1A]/70">{activeScent.subtitle}</p>
              </div>
            </div>

            {/* Right: Top -> Heart -> Base Notes Revealed in Order */}
            <div className="lg:col-span-7">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#241A1A]/75">
                  {reducedMotion
                    ? 'Reduced motion active: all fragrance note layers are displayed statically.'
                    : 'Scroll down through Signature Scents to lift the cap and unseal Top, Heart, and Base notes in order.'}
                </p>

                {/* Accessible Stage Controls */}
                <div
                  className="flex items-center gap-1.5"
                  role="group"
                  aria-label="Note layer controls"
                >
                  {(['Top', 'Heart', 'Base'] as const).map((layerName, stageIdx) => {
                    const activeStage = computedStage >= stageIdx;
                    return (
                      <button
                        key={layerName}
                        type="button"
                        onClick={() => setManualNoteStage(stageIdx)}
                        aria-pressed={computedStage === stageIdx}
                        className={`rounded-full px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] transition ${
                          activeStage
                            ? 'bg-[#651D35] text-[#FAF5EE]'
                            : 'border border-[#241A1A]/20 bg-[#FAF5EE] text-[#241A1A]/70 hover:border-[#651D35]'
                        }`}
                      >
                        {layerName}
                      </button>
                    );
                  })}
                </div>
              </div>

              {activeScent.scentNotes && (
                <div className="space-y-4">
                  {[
                    {
                      stage: 0,
                      order: '01 · Top Notes',
                      timing: 'First Impression',
                      notes: activeScent.scentNotes.top,
                    },
                    {
                      stage: 1,
                      order: '02 · Heart Notes',
                      timing: 'Floral & Aromatic Core',
                      notes: activeScent.scentNotes.heart,
                    },
                    {
                      stage: 2,
                      order: '03 · Base Notes',
                      timing: 'Warm Lingering Trail',
                      notes: activeScent.scentNotes.base,
                    },
                  ].map((tier) => {
                    const revealed = computedStage >= tier.stage;
                    return (
                      <div
                        key={tier.order}
                        style={{
                          transitionDelay: reducedMotion ? '0ms' : `${tier.stage * 80}ms`,
                        }}
                        className={`border p-5 transition-all duration-500 ease-out ${
                          revealed
                            ? 'translate-y-0 border-[#651D35]/40 bg-[#FAF5EE] opacity-100 shadow-2xs'
                            : 'translate-y-3 border-[#241A1A]/15 bg-[#FAF5EE]/60 opacity-45'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#651D35]">
                            {tier.order}
                          </span>
                          <span className="text-[11px] text-[#241A1A]/60">{tier.timing}</span>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-2">
                          {tier.notes.map((note) => (
                            <span
                              key={note}
                              className={`rounded-full border px-3 py-1 text-xs transition-all duration-300 ${
                                revealed
                                  ? 'scale-100 border-[#651D35]/20 bg-[#E9C5CA]/45 text-[#241A1A]'
                                  : 'scale-95 border-[#241A1A]/15 bg-[#E9C5CA]/20 text-[#241A1A]/60'
                              }`}
                            >
                              {revealed ? note : 'Sealed until unsealed'}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#241A1A]/15 pt-5">
                <div>
                  <p className="text-sm font-semibold text-[#241A1A]">
                    {activeScent.variants[0].priceInr !== null
                      ? `${formatInr(activeScent.variants[0].priceInr)} · ${activeScent.variants[0].label}`
                      : 'View price on official site'}
                  </p>
                  <p className="text-[11px] text-[#241A1A]/60">
                    Source: {activeScent.priceSource} ({activeScent.priceCheckedDate})
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => go({ page: 'product', slug: activeScent.slug })}
                    className="rounded-full border border-[#241A1A]/25 px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-[#241A1A] transition hover:border-[#651D35] hover:text-[#651D35]"
                  >
                    Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddToBag(activeScent, activeScent.variants[0])}
                    className="rounded-full bg-[#651D35] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF5EE] transition hover:-translate-y-0.5 hover:bg-[#241A1A]"
                  >
                    Add Scent to Bag
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. THE BEAUTY EDIT (Shade Swatches Updating Shade Name & Matching Product Photo) */}
      <section
        ref={beautyReveal.ref}
        id="beauty-edit"
        aria-labelledby="beauty-edit-heading"
        className={`mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:px-12 transition-all duration-700 ease-out ${
          beautyReveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[#241A1A]/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#651D35]">
              Pigment & Radiance
            </p>
            <h2
              id="beauty-edit-heading"
              className="font-editorial mt-1 text-4xl text-[#241A1A] sm:text-6xl"
            >
              The Beauty Edit
            </h2>
          </div>

          {/* Product tabs in The Beauty Edit */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Featured makeup products">
            {beautyProducts.map((item) => {
              const active = item.id === activeBeautyProduct.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectBeautyProduct(item)}
                  className={`rounded-full px-3.5 py-2 text-xs transition duration-300 ${
                    active
                      ? 'bg-[#241A1A] font-medium text-[#FAF5EE]'
                      : 'border border-[#241A1A]/20 text-[#241A1A] hover:border-[#651D35]'
                  }`}
                >
                  {item.brand} · {item.name.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Shade Photo */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#241A1A]/15 bg-[#E9C5CA]/30">
              <img
                key={activeBeautyVariant.id}
                src={activeBeautyVariant.image}
                alt={activeBeautyVariant.alt}
                width={720}
                height={900}
                loading="lazy"
                className="h-full w-full object-cover transition-all duration-500 ease-out"
              />
            </div>
          </div>

          {/* Interactive Shade Swatch Selector */}
          <div className="border border-[#241A1A]/15 bg-[#FAF5EE] p-6 sm:p-10 lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.18em] text-[#651D35]">
              {activeBeautyProduct.brand}
            </p>
            <h3 className="font-editorial mt-1 text-4xl text-[#241A1A]">
              {activeBeautyProduct.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#241A1A]/75">
              {activeBeautyProduct.description}
            </p>

            {/* Live Selected Shade Callout */}
            <div className="mt-6 border-y border-[#241A1A]/15 py-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#241A1A]/60">
                  Selected Shade
                </span>
                <span className="text-xs font-medium text-[#241A1A]">
                  {activeBeautyVariant.sizeOrEdition}
                </span>
              </div>
              <p
                key={activeBeautyVariant.id}
                className="font-editorial mt-1 text-2xl text-[#651D35] transition-all duration-300"
              >
                {activeBeautyVariant.shadeName ?? activeBeautyVariant.label}
              </p>

              {/* Swatch Buttons */}
              <div
                className="mt-4 flex flex-wrap items-center gap-3"
                role="group"
                aria-label={`Select shade for ${activeBeautyProduct.name}`}
              >
                {activeBeautyProduct.variants.map((variant, idx) => {
                  const selected = idx === beautyVariantIdx;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setBeautyVariantIdx(idx)}
                      aria-pressed={selected}
                      aria-label={variant.label}
                      className={`group flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs transition duration-300 ${
                        selected
                          ? 'scale-[1.03] border-[#651D35] bg-[#E9C5CA]/50 font-semibold text-[#651D35] shadow-2xs'
                          : 'border-[#241A1A]/20 text-[#241A1A] hover:scale-[1.02] hover:border-[#651D35]'
                      }`}
                    >
                      <span
                        className="flex h-5 w-5 items-center justify-center rounded-full border border-[#241A1A]/25 transition-transform duration-300 group-hover:scale-110"
                        style={{ backgroundColor: variant.swatchHex ?? '#E9C5CA' }}
                      >
                        {selected && <Check className="h-3 w-3 text-white drop-shadow" />}
                      </span>
                      <span>{variant.shadeName ?? variant.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price & Actions */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                {activeBeautyVariant.priceInr !== null ? (
                  <p className="text-lg font-semibold text-[#241A1A]">
                    {formatInr(activeBeautyVariant.priceInr)}
                  </p>
                ) : (
                  <p className="text-sm font-semibold text-[#651D35]">
                    View price on official site
                  </p>
                )}
                <p className="text-[11px] text-[#241A1A]/60">
                  {activeBeautyProduct.priceSource} · Checked {activeBeautyProduct.priceCheckedDate}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => go({ page: 'product', slug: activeBeautyProduct.slug })}
                  className="rounded-full border border-[#241A1A]/25 px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-[#241A1A] transition hover:border-[#651D35]"
                >
                  Product Page
                </button>
                <button
                  type="button"
                  onClick={() => onAddToBag(activeBeautyProduct, activeBeautyVariant)}
                  className="rounded-full bg-[#651D35] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF5EE] transition hover:-translate-y-0.5 hover:bg-[#241A1A]"
                >
                  Add Shade to Bag
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL GALLERY STRIP */}
      <section
        ref={galleryReveal.ref}
        aria-labelledby="editorial-gallery-heading"
        className={`mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:px-12 transition-all duration-700 ease-out ${
          galleryReveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="flex flex-col justify-between gap-2 border-b border-[#241A1A]/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#651D35]">
              Magazine Lookbook
            </p>
            <h2
              id="editorial-gallery-heading"
              className="font-editorial mt-1 text-4xl text-[#241A1A] sm:text-5xl"
            >
              Light, Texture & Form
            </h2>
          </div>
          <button
            type="button"
            onClick={() => go({ page: 'collection', category: 'the-edit' })}
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-[#651D35] transition hover:translate-x-0.5 hover:underline"
          >
            <span>View Full Edit</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {EDITORIAL_GALLERY.map((scene, idx) => (
            <button
              key={scene.id}
              type="button"
              onClick={() => go({ page: 'collection', category: scene.linkedCategory })}
              style={{
                transitionDelay: reducedMotion ? '0ms' : `${idx * 90}ms`,
              }}
              className={`group text-left transition-all duration-500 ${
                galleryReveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <div className="aspect-[16/11] w-full overflow-hidden border border-[#241A1A]/15 bg-[#E9C5CA]/25">
                <img
                  src={scene.image}
                  alt={scene.alt}
                  width={600}
                  height={412}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <h3 className="font-editorial mt-3 text-2xl text-[#241A1A] transition-colors group-hover:text-[#651D35]">
                {scene.title}
              </h3>
              <p className="mt-1 text-xs text-[#241A1A]/70">{scene.caption}</p>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
};

interface CollectionPageProps {
  category: CategorySlug | 'the-edit';
  onNavigate: (route: ActiveRoute) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToBag: (product: Product, variant: ProductVariant) => void;
}

export const CollectionPage: React.FC<CollectionPageProps> = ({
  category,
  onNavigate,
  wishlistIds,
  onToggleWishlist,
  onAddToBag,
}) => {
  const [selectedBrand, setSelectedBrand] = useState<'All' | StorefrontFilterBrand>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name-asc'>(
    'featured'
  );
  const reducedMotion = usePrefersReducedMotion();

  const metaMap: Record<
    CategorySlug | 'the-edit',
    { title: string; eyebrow: string; description: string }
  > = {
    'designer-bags': {
      title: 'Designer Bags',
      eyebrow: 'Saint Laurent & Gucci Handbags',
      description:
        'Iconic shoulder bags and structured leather silhouettes with verified Indian boutique details.',
    },
    makeup: {
      title: 'Makeup',
      eyebrow: 'YSL Beauty & Gucci Beauty',
      description:
        'Satin lipsticks, radiant complexion cushions, and multi-use luminous gels across curated shades.',
    },
    perfumes: {
      title: 'Perfumes',
      eyebrow: 'Signature Eau de Parfum Edit',
      description:
        'Floral, amber, and botanical fragrances with structured top, heart, and base note compositions.',
    },
    'the-edit': {
      title: 'The Edit',
      eyebrow: 'Complete 12-Piece Storefront Selection',
      description:
        'All verified pieces across Saint Laurent, YSL Beauty, Gucci, and Gucci Beauty.',
    },
  };

  const meta = metaMap[category];

  const baseItems = CATALOG.filter((item) => {
    if (category !== 'the-edit' && item.category !== category) return false;
    if (selectedBrand !== 'All' && item.filterBrand !== selectedBrand) return false;
    return true;
  });

  const sortedItems = [...baseItems].sort((a, b) => {
    const priceA = a.variants[0]?.priceInr ?? Number.POSITIVE_INFINITY;
    const priceB = b.variants[0]?.priceInr ?? Number.POSITIVE_INFINITY;
    if (sortBy === 'price-asc') return priceA - priceB;
    if (sortBy === 'price-desc') {
      if (priceA === Number.POSITIVE_INFINITY && priceB === Number.POSITIVE_INFINITY) return 0;
      if (priceA === Number.POSITIVE_INFINITY) return 1;
      if (priceB === Number.POSITIVE_INFINITY) return -1;
      return priceB - priceA;
    }
    if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <main className="mx-auto max-w-[1440px] px-4 pt-10 pb-12 sm:px-8 lg:px-12">
      <div className="mb-8">
        <p className="animate-hero-rise text-xs uppercase tracking-[0.18em] text-[#651D35]">
          {meta.eyebrow}
        </p>
        <h1 className="font-editorial animate-hero-rise-delay-1 mt-1 text-5xl text-[#241A1A] sm:text-7xl">
          {meta.title}
        </h1>
        <p className="animate-hero-rise-delay-2 mt-3 max-w-2xl text-sm leading-relaxed text-[#241A1A]/75">
          {meta.description}
        </p>
      </div>

      <FilterToolbar
        selectedBrand={selectedBrand}
        onSelectBrand={setSelectedBrand}
        sortBy={sortBy}
        onChangeSort={setSortBy}
        onReset={() => {
          setSelectedBrand('All');
          setSortBy('featured');
        }}
        resultCount={sortedItems.length}
      />

      {sortedItems.length === 0 ? (
        <div className="mt-10 border border-dashed border-[#241A1A]/25 bg-[#E9C5CA]/20 p-12 text-center">
          <p className="font-editorial text-3xl text-[#241A1A]">No items match this filter</p>
          <button
            type="button"
            onClick={() => {
              setSelectedBrand('All');
              setSortBy('featured');
            }}
            className="mt-4 rounded-full bg-[#651D35] px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#FAF5EE]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sortedItems.map((product, idx) => (
            <div
              key={product.id}
              style={{
                transitionDelay: reducedMotion ? '0ms' : `${idx * 55}ms`,
              }}
              className="animate-hero-rise"
            >
              <ProductCard
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onOpenProduct={(slug) => {
                  onNavigate({ page: 'product', slug });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onQuickAdd={onAddToBag}
              />
            </div>
          ))}
        </div>
      )}
    </main>
  );
};

interface ProductDetailPageProps {
  slug: string;
  onNavigate: (route: ActiveRoute) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToBag: (product: Product, variant: ProductVariant) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  slug,
  onNavigate,
  wishlistIds,
  onToggleWishlist,
  onAddToBag,
}) => {
  const product = CATALOG.find((item) => item.slug === slug) ?? CATALOG[0];
  const [variantIdx, setVariantIdx] = useState(0);
  const activeVariant = product.variants[variantIdx] ?? product.variants[0];
  const isWishlisted = wishlistIds.includes(product.id);

  const galleryFrames = [
    activeVariant.image,
    ...product.variants.filter((v) => v.id !== activeVariant.id).map((v) => v.image),
  ];
  const [galleryIdx, setGalleryIdx] = useState(0);
  const displayedImage = galleryFrames[galleryIdx] ?? activeVariant.image;

  const handleVariantChange = (idx: number) => {
    setVariantIdx(idx);
    setGalleryIdx(0);
  };

  return (
    <main className="mx-auto max-w-[1440px] px-4 pt-8 pb-12 sm:px-8 lg:px-12">
      {/* Breadcrumb */}
      <div className="mb-8 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#241A1A]/65">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="hover:text-[#651D35]"
        >
          Home
        </button>
        <span>/</span>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'collection', category: product.category })}
          className="hover:text-[#651D35]"
        >
          {product.categoryLabel}
        </button>
        <span>/</span>
        <span className="text-[#651D35]">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Gallery */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#241A1A]/15 bg-[#E9C5CA]/25">
            <img
              key={`${displayedImage}-${galleryIdx}`}
              src={displayedImage}
              alt={activeVariant.alt}
              width={880}
              height={1100}
              className="h-full w-full object-cover transition duration-500 ease-out"
            />
            {galleryFrames.length > 1 && (
              <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setGalleryIdx((prev) => (prev - 1 + galleryFrames.length) % galleryFrames.length)
                  }
                  aria-label="Previous gallery image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#241A1A]/20 bg-[#FAF5EE]/90 text-[#241A1A] transition hover:scale-105 hover:border-[#651D35]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryIdx((prev) => (prev + 1) % galleryFrames.length)}
                  aria-label="Next gallery image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#241A1A]/20 bg-[#FAF5EE]/90 text-[#241A1A] transition hover:scale-105 hover:border-[#651D35]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Thumbnail Strip */}
          {galleryFrames.length > 1 && (
            <div className="mt-3 flex gap-3">
              {galleryFrames.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => setGalleryIdx(idx)}
                  aria-label={`Gallery view ${idx + 1}`}
                  className={`h-20 w-16 overflow-hidden border transition ${
                    galleryIdx === idx
                      ? 'border-[#651D35] ring-1 ring-[#651D35]'
                      : 'border-[#241A1A]/15 opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={src}
                    alt={`${product.name} view ${idx + 1}`}
                    width={64}
                    height={80}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Product Details */}
        <div className="animate-hero-rise lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#651D35]">
            {product.brand} · {product.categoryLabel}
          </p>
          <h1 className="font-editorial mt-2 text-5xl leading-none text-[#241A1A]">
            {product.name}
          </h1>
          <p className="mt-2 text-sm text-[#241A1A]/75">{product.subtitle}</p>

          {/* Price Block */}
          <div className="mt-6 border-y border-[#241A1A]/15 py-4">
            {activeVariant.priceInr !== null ? (
              <p className="text-2xl font-semibold text-[#241A1A]">
                {formatInr(activeVariant.priceInr)}
              </p>
            ) : (
              <p className="text-lg font-semibold text-[#651D35]">View price on official site</p>
            )}
            <p className="mt-1 text-xs text-[#241A1A]/60">
              Source: {product.priceSource} · Checked {product.priceCheckedDate}
            </p>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-[#241A1A]/85">{product.description}</p>
          <p className="mt-3 font-editorial text-xl italic text-[#651D35]">
            “{product.editorialNote}”
          </p>

          {/* Variant Selector */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-xs">
              <span className="uppercase tracking-[0.15em] text-[#241A1A]/70">
                Variant / Shade / Size
              </span>
              <span className="font-medium text-[#241A1A]">{activeVariant.label}</span>
            </div>

            <div className="mt-3 flex flex-wrap gap-2.5">
              {product.variants.map((variant, idx) => {
                const active = idx === variantIdx;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => handleVariantChange(idx)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs transition duration-300 ${
                      active
                        ? 'border-[#651D35] bg-[#651D35] text-[#FAF5EE]'
                        : 'border-[#241A1A]/20 text-[#241A1A] hover:border-[#651D35]'
                    }`}
                  >
                    {variant.swatchHex && (
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-white/40"
                        style={{ backgroundColor: variant.swatchHex }}
                        aria-hidden="true"
                      />
                    )}
                    <span>{variant.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scent Notes if Perfume */}
          {product.scentNotes && (
            <div className="mt-6 border border-[#241A1A]/15 bg-[#E9C5CA]/25 p-4 text-xs">
              <p className="font-semibold uppercase tracking-[0.15em] text-[#651D35]">
                Olfactory Pyramid
              </p>
              <dl className="mt-2.5 space-y-1.5">
                <div>
                  <dt className="inline font-semibold text-[#241A1A]">Top: </dt>
                  <dd className="inline text-[#241A1A]/80">
                    {product.scentNotes.top.join(' · ')}
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#241A1A]">Heart: </dt>
                  <dd className="inline text-[#241A1A]/80">
                    {product.scentNotes.heart.join(' · ')}
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#241A1A]">Base: </dt>
                  <dd className="inline text-[#241A1A]/80">
                    {product.scentNotes.base.join(' · ')}
                  </dd>
                </div>
              </dl>
            </div>
          )}

          {/* Add to Bag + Wishlist */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => onAddToBag(product, activeVariant)}
              className="flex-1 rounded-full bg-[#651D35] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF5EE] transition hover:-translate-y-0.5 hover:bg-[#241A1A]"
            >
              Add to Bag
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-pressed={isWishlisted}
              className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-4 text-xs font-medium uppercase tracking-[0.14em] transition ${
                isWishlisted
                  ? 'border-[#651D35] bg-[#E9C5CA]/50 text-[#651D35]'
                  : 'border-[#241A1A]/25 text-[#241A1A] hover:border-[#651D35]'
              }`}
            >
              <Heart className="h-4 w-4" fill={isWishlisted ? 'currentColor' : 'none'} />
              <span>{isWishlisted ? 'Wishlisted' : 'Wishlist'}</span>
            </button>
          </div>

          {/* Official Site Link */}
          <div className="mt-6 border-t border-[#241A1A]/15 pt-5">
            <a
              href={product.officialUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#651D35] underline underline-offset-4 hover:text-[#241A1A]"
            >
              <span>View on official site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </main>
  );
};
