import { useEffect, useState } from 'react';
import { Product, ProductVariant } from './catalog';
import {
  ActiveRoute,
  BagDrawer,
  BagItem,
  Footer,
  Header,
  SearchModal,
  WishlistDrawer,
} from './components';
import { CollectionPage, HomePage, ProductDetailPage } from './pages';

const WISHLIST_STORAGE_KEY = 'zerola_demo_wishlist_v1';
const BAG_STORAGE_KEY = 'zerola_demo_bag_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function App() {
  const [route, setRoute] = useState<ActiveRoute>({ page: 'home' });
  const [searchOpen, setSearchOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);

  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_STORAGE_KEY, ['sl-bag-le5a7', 'ysl-perfume-libre'])
  );

  const [bagItems, setBagItems] = useState<BagItem[]>(() =>
    readStorage<BagItem[]>(BAG_STORAGE_KEY, [
      { productId: 'ysl-makeup-rouge-pur-couture', variantId: 'rpc-rm', quantity: 1 },
    ])
  );

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [bagItems]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      setToastMessage(exists ? 'Removed from Wishlist' : 'Saved to Wishlist');
      return next;
    });
  };

  const handleAddToBag = (product: Product, variant: ProductVariant) => {
    setBagItems((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.variantId === variant.id
      );
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + 1 };
        return updated;
      }
      return [...prev, { productId: product.id, variantId: variant.id, quantity: 1 }];
    });
    setToastMessage(`Added ${product.name} (${variant.label}) to Bag`);
  };

  const handleUpdateBagQty = (productId: string, variantId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveBagItem = (productId: string, variantId: string) => {
    setBagItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
  };

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FAF5EE] text-[#241A1A]">
      <Header
        route={route}
        onNavigate={setRoute}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenBag={() => setBagOpen(true)}
        wishlistCount={wishlistIds.length}
        bagCount={totalBagCount}
      />

      {route.page === 'home' && (
        <HomePage
          onNavigate={setRoute}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddToBag={handleAddToBag}
        />
      )}

      {route.page === 'collection' && (
        <CollectionPage
          category={route.category}
          onNavigate={setRoute}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddToBag={handleAddToBag}
        />
      )}

      {route.page === 'product' && (
        <ProductDetailPage
          slug={route.slug}
          onNavigate={setRoute}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddToBag={handleAddToBag}
        />
      )}

      <Footer
        onNavigate={setRoute}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenBag={() => setBagOpen(true)}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(slug) => {
          setRoute({ page: 'product', slug });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <WishlistDrawer
        open={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlistIds={wishlistIds}
        onToggleWishlist={handleToggleWishlist}
        onSelectProduct={(slug) => {
          setRoute({ page: 'product', slug });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onAddToBag={handleAddToBag}
      />

      <BagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        items={bagItems}
        onUpdateQty={handleUpdateBagQty}
        onRemoveItem={handleRemoveBagItem}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-full border border-[#651D35]/30 bg-[#241A1A] px-4 py-2.5 text-xs font-medium text-[#FAF5EE] shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
