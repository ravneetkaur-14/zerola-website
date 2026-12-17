import React, { useState } from 'react';
import {
  Search,
  Heart,
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
  ExternalLink,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import {
  CATALOG,
  CategorySlug,
  Product,
  ProductVariant,
  StorefrontFilterBrand,
  formatInr,
} from './catalog';

export type ActiveRoute =
  | { page: 'home' }
  | { page: 'collection'; category: CategorySlug | 'the-edit' }
  | { page: 'product'; slug: string };

interface HeaderProps {
  route: ActiveRoute;
  onNavigate: (route: ActiveRoute) => void;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
  wishlistCount: number;
  bagCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  route,
  onNavigate,
  onOpenSearch,
  onOpenWishlist,
  onOpenBag,
  wishlistCount,
  bagCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ label: string; target: ActiveRoute; keyId: string }> = [
    { label: 'Makeup', target: { page: 'collection', category: 'makeup' }, keyId: 'makeup' },
    {
      label: 'Designer Bags',
      target: { page: 'collection', category: 'designer-bags' },
      keyId: 'designer-bags',
    },
    { label: 'Perfumes', target: { page: 'collection', category: 'perfumes' }, keyId: 'perfumes' },
    { label: 'The Edit', target: { page: 'collection', category: 'the-edit' }, keyId: 'the-edit' },
  ];

  const isActive = (keyId: string) =>
    route.page === 'collection' && route.category === keyId;

  const handleNavClick = (target: ActiveRoute) => {
    onNavigate(target);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#241A1A]/15 bg-[#FAF5EE]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:h-20 sm:px-8 lg:px-12">
        {/* Left: Mobile hamburger + Desktop links */}
        <div className="flex items-center gap-6 lg:gap-8">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#241A1A]/20 text-[#241A1A] transition hover:border-[#651D35] hover:text-[#651D35] md:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : (
              <span className="flex flex-col gap-1" aria-hidden="true">
                <span className="block h-[1.5px] w-4 bg-current" />
                <span className="block h-[1.5px] w-4 bg-current" />
              </span>
            )}
          </button>

          <nav aria-label="Primary collection navigation" className="hidden items-center gap-6 md:flex lg:gap-8">
            {navItems.slice(0, 2).map((item) => (
              <button
                key={item.keyId}
                type="button"
                onClick={() => handleNavClick(item.target)}
                className={`text-xs uppercase tracking-[0.16em] transition ${
                  isActive(item.keyId)
                    ? 'font-semibold text-[#651D35] underline decoration-[#651D35] underline-offset-8'
                    : 'text-[#241A1A]/80 hover:text-[#651D35]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Center Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick({ page: 'home' })}
          className="font-editorial text-3xl tracking-[0.14em] text-[#651D35] transition hover:opacity-80 sm:text-4xl"
          aria-label="ZEROLA Home"
        >
          ZEROLA
        </button>

        {/* Right: Remaining Nav + Search, Wishlist, Bag */}
        <div className="flex items-center gap-3 sm:gap-5 lg:gap-7">
          <nav aria-label="Secondary collection navigation" className="hidden items-center gap-6 md:flex lg:gap-8">
            {navItems.slice(2).map((item) => (
              <button
                key={item.keyId}
                type="button"
                onClick={() => handleNavClick(item.target)}
                className={`text-xs uppercase tracking-[0.16em] transition ${
                  isActive(item.keyId)
                    ? 'font-semibold text-[#651D35] underline decoration-[#651D35] underline-offset-8'
                    : 'text-[#241A1A]/80 hover:text-[#651D35]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#241A1A] transition hover:bg-[#E9C5CA]/40 hover:text-[#651D35]"
              aria-label="Search catalog"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#241A1A] transition hover:bg-[#E9C5CA]/40 hover:text-[#651D35]"
              aria-label={`Wishlist (${wishlistCount} saved items)`}
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.75} />
              {wishlistCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#651D35] px-1 text-[10px] font-medium text-[#FAF5EE]">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              className="relative inline-flex h-10 items-center gap-1.5 rounded-full border border-[#241A1A]/20 px-3 text-xs font-medium text-[#241A1A] transition hover:border-[#651D35] hover:bg-[#651D35] hover:text-[#FAF5EE]"
              aria-label={`Shopping Bag (${bagCount} items)`}
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
              <span className="hidden sm:inline uppercase tracking-[0.12em]">Bag</span>
              <span className="rounded-full bg-[#E9C5CA] px-1.5 py-0.5 text-[10px] font-semibold text-[#651D35]">
                {bagCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-[#241A1A]/15 bg-[#FAF5EE] px-4 py-5 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-3">
            <button
              type="button"
              onClick={() => handleNavClick({ page: 'home' })}
              className="flex items-center justify-between py-1.5 text-left text-sm uppercase tracking-[0.16em] text-[#241A1A]"
            >
              <span>Home</span>
              <ArrowUpRight className="h-4 w-4 text-[#651D35]" />
            </button>
            {navItems.map((item) => (
              <button
                key={item.keyId}
                type="button"
                onClick={() => handleNavClick(item.target)}
                className="flex items-center justify-between border-t border-[#241A1A]/10 pt-3 text-left text-sm uppercase tracking-[0.16em] text-[#241A1A]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 text-[#651D35]" />
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

interface BrandFilterBarProps {
  selectedBrand: 'All' | StorefrontFilterBrand;
  onSelectBrand: (brand: 'All' | StorefrontFilterBrand) => void;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'name-asc';
  onChangeSort: (sort: 'featured' | 'price-asc' | 'price-desc' | 'name-asc') => void;
  onReset: () => void;
  resultCount: number;
}

export const FilterToolbar: React.FC<BrandFilterBarProps> = ({
  selectedBrand,
  onSelectBrand,
  sortBy,
  onChangeSort,
  onReset,
  resultCount,
}) => {
  const filters: Array<'All' | StorefrontFilterBrand> = ['All', 'Saint Laurent', 'Gucci'];

  return (
    <div className="flex flex-col justify-between gap-4 border-y border-[#241A1A]/15 py-4 sm:flex-row sm:items-center">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by house">
        {filters.map((brand) => {
          const active = selectedBrand === brand;
          return (
            <button
              key={brand}
              type="button"
              onClick={() => onSelectBrand(brand)}
              aria-pressed={active}
              className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.14em] transition ${
                active
                  ? 'bg-[#651D35] text-[#FAF5EE]'
                  : 'border border-[#241A1A]/20 bg-transparent text-[#241A1A] hover:border-[#651D35] hover:text-[#651D35]'
              }`}
            >
              {brand === 'All' ? 'All Houses' : brand}
            </button>
          );
        })}
        {(selectedBrand !== 'All' || sortBy !== 'featured') && (
          <button
            type="button"
            onClick={onReset}
            className="ml-1 text-xs uppercase tracking-[0.14em] text-[#651D35] underline underline-offset-4 hover:opacity-75"
          >
            Reset
          </button>
        )}
      </div>

      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <span className="text-xs text-[#241A1A]/65">{resultCount} pieces</span>
        <label className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#241A1A]/75">
          <span>Sort</span>
          <select
            value={sortBy}
            onChange={(e) =>
              onChangeSort(e.target.value as 'featured' | 'price-asc' | 'price-desc' | 'name-asc')
            }
            className="rounded-full border border-[#241A1A]/20 bg-[#FAF5EE] px-3.5 py-1.5 text-xs font-medium text-[#241A1A] transition hover:border-[#651D35]"
          >
            <option value="featured">Curated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
          </select>
        </label>
      </div>
    </div>
  );
};

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (slug: string) => void;
  onQuickAdd: (product: Product, variant: ProductVariant) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onOpenProduct,
  onQuickAdd,
}) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeVariant = product.variants[selectedIdx] ?? product.variants[0];

  return (
    <article className="group flex flex-col justify-between border border-[#241A1A]/12 bg-[#FAF5EE] transition duration-300 hover:border-[#651D35]/40">
      <div>
        {/* Image Frame with reserved aspect ratio */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E9C5CA]/30">
          <button
            type="button"
            onClick={() => onOpenProduct(product.slug)}
            className="block h-full w-full text-left"
            aria-label={`View ${product.name} by ${product.brand}`}
          >
            <img
              src={activeVariant.image}
              alt={activeVariant.alt}
              width={600}
              height={750}
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
            />
          </button>

          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-pressed={isWishlisted}
            aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={`absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border transition ${
              isWishlisted
                ? 'border-[#651D35] bg-[#651D35] text-[#FAF5EE]'
                : 'border-[#241A1A]/15 bg-[#FAF5EE]/90 text-[#241A1A] hover:border-[#651D35] hover:text-[#651D35]'
            }`}
          >
            <Heart
              className="h-4 w-4"
              strokeWidth={1.75}
              fill={isWishlisted ? 'currentColor' : 'none'}
            />
          </button>

          <div className="absolute bottom-3 left-3 rounded-full bg-[#FAF5EE]/92 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#241A1A]">
            {product.brand}
          </div>
        </div>

        {/* Details */}
        <div className="p-4 sm:p-5">
          <div className="mb-1 flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#241A1A]/60">
            <span>{product.categoryLabel}</span>
            <span>{activeVariant.shadeName ?? activeVariant.label}</span>
          </div>

          <button
            type="button"
            onClick={() => onOpenProduct(product.slug)}
            className="text-left"
          >
            <h3 className="font-editorial text-2xl leading-tight text-[#241A1A] transition group-hover:text-[#651D35]">
              {product.name}
            </h3>
          </button>

          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#241A1A]/75">
            {product.subtitle}
          </p>

          {/* Variant Swatches / Editions */}
          {product.variants.length > 1 && (
            <div className="mt-3.5 flex flex-wrap items-center gap-2" role="group" aria-label={`Variants for ${product.name}`}>
              {product.variants.map((variant, idx) => {
                const selected = idx === selectedIdx;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    aria-pressed={selected}
                    title={variant.label}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition ${
                      selected
                        ? 'border-[#651D35] bg-[#E9C5CA]/45 font-medium text-[#651D35]'
                        : 'border-[#241A1A]/15 text-[#241A1A]/75 hover:border-[#241A1A]/40'
                    }`}
                  >
                    {variant.swatchHex && (
                      <span
                        className="h-3 w-3 rounded-full border border-[#241A1A]/25"
                        style={{ backgroundColor: variant.swatchHex }}
                        aria-hidden="true"
                      />
                    )}
                    <span>{variant.shadeName ?? variant.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Price & Add to Bag */}
      <div className="border-t border-[#241A1A]/10 px-4 py-3.5 sm:px-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            {activeVariant.priceInr !== null ? (
              <p className="text-sm font-semibold text-[#241A1A]">
                {formatInr(activeVariant.priceInr)}
              </p>
            ) : (
              <p className="text-xs font-medium text-[#651D35]">
                View price on official site
              </p>
            )}
            <p className="text-[10px] text-[#241A1A]/55">
              Checked {product.priceCheckedDate}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onQuickAdd(product, activeVariant)}
            className="rounded-full bg-[#241A1A] px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#FAF5EE] transition hover:bg-[#651D35]"
          >
            Add to Bag
          </button>
        </div>
      </div>
    </article>
  );
};

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (slug: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState('');
  const [brandFilter, setBrandFilter] = useState<'All' | StorefrontFilterBrand>('All');

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matches = CATALOG.filter((item) => {
    const matchesBrand = brandFilter === 'All' || item.filterBrand === brandFilter;
    if (!matchesBrand) return false;
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.brand.toLowerCase().includes(q) ||
      item.filterBrand.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.variants.some((v) => v.label.toLowerCase().includes(q))
    );
  });

  const handleReset = () => {
    setQuery('');
    setBrandFilter('All');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#241A1A]/60 p-4 pt-12 backdrop-blur-sm sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Search Zerola catalog"
    >
      <div className="max-h-[82vh] w-full max-w-3xl overflow-y-auto border border-[#241A1A]/20 bg-[#FAF5EE] p-6 shadow-2xl sm:p-8">
        <div className="flex items-center justify-between border-b border-[#241A1A]/15 pb-4">
          <div className="flex flex-1 items-center gap-3">
            <Search className="h-5 w-5 text-[#651D35]" />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by product name, brand, or category (e.g. Jackie, Libre, Lip)..."
              className="w-full bg-transparent text-base text-[#241A1A] placeholder:text-[#241A1A]/45 focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="ml-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#241A1A]/15 text-[#241A1A] hover:border-[#651D35] hover:text-[#651D35]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Brand filter chips */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(['All', 'Saint Laurent', 'Gucci'] as const).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBrandFilter(b)}
                aria-pressed={brandFilter === b}
                className={`rounded-full px-3.5 py-1.5 text-xs uppercase tracking-[0.14em] transition ${
                  brandFilter === b
                    ? 'bg-[#651D35] text-[#FAF5EE]'
                    : 'border border-[#241A1A]/20 text-[#241A1A] hover:border-[#651D35]'
                }`}
              >
                {b === 'All' ? 'All Brands' : b}
              </button>
            ))}
          </div>
          {(query || brandFilter !== 'All') && (
            <button
              type="button"
              onClick={handleReset}
              className="text-xs uppercase tracking-[0.14em] text-[#651D35] underline underline-offset-4"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Results */}
        <div className="mt-6">
          {matches.length === 0 ? (
            <div className="border border-dashed border-[#241A1A]/25 bg-[#E9C5CA]/20 p-8 text-center">
              <p className="font-editorial text-2xl text-[#241A1A]">
                No matching pieces found
              </p>
              <p className="mt-1 text-xs text-[#241A1A]/70">
                Try searching for Le 5 à 7, Jackie 1961, Libre, Bloom, or Rouge Pur Couture.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-4 rounded-full bg-[#651D35] px-5 py-2 text-xs uppercase tracking-[0.14em] text-[#FAF5EE]"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#241A1A]/10">
              {matches.map((item) => {
                const firstVariant = item.variants[0];
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectProduct(item.slug);
                        onClose();
                      }}
                      className="flex w-full items-center justify-between gap-4 py-3.5 text-left transition hover:bg-[#E9C5CA]/20 px-2"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={firstVariant.image}
                          alt={firstVariant.alt}
                          width={56}
                          height={70}
                          className="h-16 w-12 object-cover"
                        />
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.16em] text-[#651D35]">
                            {item.brand} · {item.categoryLabel}
                          </p>
                          <p className="font-editorial text-xl text-[#241A1A]">{item.name}</p>
                          <p className="text-xs text-[#241A1A]/65">{item.subtitle}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        {firstVariant.priceInr !== null ? (
                          <span className="text-sm font-medium text-[#241A1A]">
                            {formatInr(firstVariant.priceInr)}
                          </span>
                        ) : (
                          <span className="text-xs text-[#651D35]">Official site price</span>
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

interface WishlistDrawerProps {
  open: boolean;
  onClose: () => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onSelectProduct: (slug: string) => void;
  onAddToBag: (product: Product, variant: ProductVariant) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  onClose,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onAddToBag,
}) => {
  if (!open) return null;
  const savedProducts = CATALOG.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#241A1A]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Wishlist"
    >
      <div className="flex h-full w-full max-w-md flex-col justify-between bg-[#FAF5EE] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#241A1A]/15 pb-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#651D35]">Saved Edit</p>
            <h2 className="font-editorial text-3xl text-[#241A1A]">
              Wishlist ({savedProducts.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#241A1A]/15 text-[#241A1A] hover:border-[#651D35]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="my-4 flex-1 overflow-y-auto">
          {savedProducts.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center px-4">
              <Heart className="h-8 w-8 text-[#651D35]/50" strokeWidth={1.5} />
              <p className="mt-3 font-editorial text-2xl text-[#241A1A]">
                Your wishlist is quiet
              </p>
              <p className="mt-1 text-xs text-[#241A1A]/65">
                Tap the heart on any handbag, perfume, or shade to save it for later.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#241A1A]/12">
              {savedProducts.map((item) => {
                const variant = item.variants[0];
                return (
                  <li key={item.id} className="flex gap-4 py-4">
                    <img
                      src={variant.image}
                      alt={variant.alt}
                      width={68}
                      height={84}
                      className="h-24 w-16 shrink-0 object-cover"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.16em] text-[#651D35]">
                          {item.brand}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectProduct(item.slug);
                            onClose();
                          }}
                          className="text-left font-editorial text-xl text-[#241A1A] hover:text-[#651D35]"
                        >
                          {item.name}
                        </button>
                        <p className="text-xs text-[#241A1A]/65">
                          {variant.priceInr !== null
                            ? formatInr(variant.priceInr)
                            : 'View price on official site'}
                        </p>
                      </div>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onAddToBag(item, variant)}
                          className="rounded-full bg-[#241A1A] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#FAF5EE] hover:bg-[#651D35]"
                        >
                          Move to Bag
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleWishlist(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-xs text-[#241A1A]/60 hover:text-[#651D35]"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="border-t border-[#241A1A]/15 pt-4 text-[11px] text-[#241A1A]/65">
          Zerola is an independent storefront demo. Saved items persist locally in your browser.
        </div>
      </div>
    </div>
  );
};

export interface BagItem {
  productId: string;
  variantId: string;
  quantity: number;
}

interface BagDrawerProps {
  open: boolean;
  onClose: () => void;
  items: BagItem[];
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
}) => {
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  if (!open) return null;

  const resolvedItems = items
    .map((entry) => {
      const product = CATALOG.find((p) => p.id === entry.productId);
      const variant = product?.variants.find((v) => v.id === entry.variantId);
      if (!product || !variant) return null;
      return { product, variant, quantity: entry.quantity };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const pricedSubtotal = resolvedItems.reduce((sum, row) => {
    if (row.variant.priceInr === null) return sum;
    return sum + row.variant.priceInr * row.quantity;
  }, 0);

  const unpricedItems = resolvedItems.filter((row) => row.variant.priceInr === null);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#241A1A]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div className="flex h-full w-full max-w-md flex-col justify-between bg-[#FAF5EE] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#241A1A]/15 pb-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#651D35]">
              Storefront Demo Selection
            </p>
            <h2 className="font-editorial text-3xl text-[#241A1A]">
              Shopping Bag ({resolvedItems.reduce((acc, i) => acc + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#241A1A]/15 text-[#241A1A] hover:border-[#651D35]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="my-4 flex-1 overflow-y-auto">
          {resolvedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center px-4">
              <ShoppingBag className="h-8 w-8 text-[#651D35]/50" strokeWidth={1.5} />
              <p className="mt-3 font-editorial text-2xl text-[#241A1A]">Your bag is empty</p>
              <p className="mt-1 text-xs text-[#241A1A]/65">
                Explore Designer Bags, Perfumes, or Makeup to curate your selection.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#241A1A]/12">
              {resolvedItems.map(({ product, variant, quantity }) => (
                <li key={`${product.id}-${variant.id}`} className="flex gap-4 py-4">
                  <img
                    src={variant.image}
                    alt={variant.alt}
                    width={68}
                    height={84}
                    className="h-24 w-16 shrink-0 object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.16em] text-[#651D35]">
                            {product.brand}
                          </p>
                          <p className="font-editorial text-lg leading-snug text-[#241A1A]">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#241A1A]/65">{variant.label}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id, variant.id)}
                          aria-label={`Remove ${product.name} ${variant.label}`}
                          className="text-[#241A1A]/50 hover:text-[#651D35]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#241A1A]/20">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, variant.id, -1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 text-[#241A1A] hover:text-[#651D35]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-medium">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, variant.id, 1)}
                          aria-label="Increase quantity"
                          className="p-1.5 text-[#241A1A] hover:text-[#651D35]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        {variant.priceInr !== null ? (
                          <span className="text-xs font-semibold text-[#241A1A]">
                            {formatInr(variant.priceInr * quantity)}
                          </span>
                        ) : (
                          <a
                            href={product.officialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#651D35] underline"
                          >
                            <span>View price on official site</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Subtotal & Unpriced Items Breakdown */}
        <div className="border-t border-[#241A1A]/15 pt-4">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.14em] text-[#241A1A]/75">
              Priced Items Subtotal
            </span>
            <span className="text-base font-semibold text-[#241A1A]">
              {formatInr(pricedSubtotal)}
            </span>
          </div>

          {unpricedItems.length > 0 && (
            <div className="mt-2.5 rounded border border-[#651D35]/25 bg-[#E9C5CA]/30 p-3 text-xs text-[#241A1A]">
              <p className="font-medium text-[#651D35]">
                Unpriced items excluded from subtotal ({unpricedItems.length}):
              </p>
              <ul className="mt-1 space-y-1">
                {unpricedItems.map(({ product, variant, quantity }) => (
                  <li key={`${product.id}-${variant.id}-unpriced`} className="flex items-center justify-between gap-2">
                    <span>
                      {product.name} ({variant.label}) × {quantity}
                    </span>
                    <a
                      href={product.officialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 font-medium text-[#651D35] underline"
                    >
                      View price on official site
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {demoSubmitted ? (
            <div className="mt-4 flex items-center gap-2 border border-[#651D35]/30 bg-[#E9C5CA]/40 p-3 text-xs text-[#651D35]">
              <Sparkles className="h-4 w-4 shrink-0" />
              <span>
                Demo bag note recorded. Zerola is an independent storefront demo—no real payment was processed.
              </span>
            </div>
          ) : (
            <button
              type="button"
              disabled={resolvedItems.length === 0}
              onClick={() => setDemoSubmitted(true)}
              className="mt-4 w-full rounded-full bg-[#651D35] py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF5EE] transition hover:bg-[#241A1A] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Review Demo Bag Summary
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface FooterProps {
  onNavigate: (route: ActiveRoute) => void;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenWishlist,
  onOpenBag,
}) => {
  const go = (route: ActiveRoute) => {
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-24 border-t border-[#241A1A]/15 bg-[#FAF5EE] text-[#241A1A]">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Editorial Column */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => go({ page: 'home' })}
              className="font-editorial text-4xl tracking-[0.14em] text-[#651D35]"
            >
              ZEROLA
            </button>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#241A1A]/75">
              An editorial storefront demo celebrating sculpted leather bags, luminous makeup
              shades, and signature perfumes from Saint Laurent, YSL Beauty, Gucci, and Gucci Beauty.
            </p>
            <p className="mt-4 inline-block rounded-full border border-[#241A1A]/20 bg-[#E9C5CA]/30 px-3 py-1 text-[11px] font-medium text-[#651D35]">
              Independent Storefront Demo · Prices in INR (₹)
            </p>
          </div>

          {/* Collections */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#651D35]">
              Collections
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => go({ page: 'collection', category: 'makeup' })}
                  className="text-[#241A1A]/80 transition hover:text-[#651D35]"
                >
                  Makeup
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go({ page: 'collection', category: 'designer-bags' })}
                  className="text-[#241A1A]/80 transition hover:text-[#651D35]"
                >
                  Designer Bags
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go({ page: 'collection', category: 'perfumes' })}
                  className="text-[#241A1A]/80 transition hover:text-[#651D35]"
                >
                  Perfumes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go({ page: 'collection', category: 'the-edit' })}
                  className="text-[#241A1A]/80 transition hover:text-[#651D35]"
                >
                  The Edit
                </button>
              </li>
            </ul>
          </div>

          {/* Bag & Wishlist */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#651D35]">
              Your Selection
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => go({ page: 'collection', category: 'the-edit' })}
                  className="text-[#241A1A]/80 transition hover:text-[#651D35]"
                >
                  The Edit
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenWishlist}
                  className="text-[#241A1A]/80 transition hover:text-[#651D35]"
                >
                  Wishlist
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBag}
                  className="text-[#241A1A]/80 transition hover:text-[#651D35]"
                >
                  Shopping Bag
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#241A1A]/12 pt-6 text-xs text-[#241A1A]/60 sm:flex-row">
          <p>
            ZEROLA is an independent storefront demo created for editorial exploration. Brand trademarks belong to their respective houses.
          </p>
          <p>© {new Date().getFullYear()} ZEROLA Storefront Demo</p>
        </div>
      </div>
    </footer>
  );
};
