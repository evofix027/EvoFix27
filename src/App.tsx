/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, ShoppingBag, SlidersHorizontal, X } from 'lucide-react';
import {
  CATEGORIES,
  CartItem,
  PRICE_RANGES,
  PriceRangeKey,
  SERVICES,
  ServiceCategory,
  ServiceItem,
  SortOrder,
  buildCartKey,
  formatBRL,
  getServicePriceBounds,
} from './data/services';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServiceCard } from './components/ServiceCard';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { HowItWorks } from './components/HowItWorks';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'evofix_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<
    'Todas' | ServiceCategory
  >('Todas');
  const [selectedPriceRange, setSelectedPriceRange] =
    useState<PriceRangeKey>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');

  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [inspectedService, setInspectedService] = useState<{
    service: ServiceItem;
    variations: Record<string, string>;
  } | null>(null);

  const [addedToast, setAddedToast] = useState<{
    serviceName: string;
    totalCount: number;
  } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    if (!addedToast) return;
    const timer = window.setTimeout(() => setAddedToast(null), 4500);
    return () => window.clearTimeout(timer);
  }, [addedToast]);

  const filteredServices = useMemo(() => {
    const matches = SERVICES.filter((service) => {
      const categoryMatch =
        selectedCategory === 'Todas' || service.category === selectedCategory;

      const { minPrice, maxPrice } = getServicePriceBounds(service);
      let priceMatch = true;
      if (selectedPriceRange === 'up-to-130') {
        priceMatch = minPrice <= 130;
      } else if (selectedPriceRange === '131-to-170') {
        priceMatch = maxPrice >= 131 && minPrice <= 170;
      } else if (selectedPriceRange === 'above-170') {
        priceMatch = maxPrice > 170;
      }

      return categoryMatch && priceMatch;
    });

    if (sortOrder === 'price-asc') {
      return [...matches].sort((a, b) => a.basePrice - b.basePrice);
    }
    if (sortOrder === 'price-desc') {
      return [...matches].sort((a, b) => b.basePrice - a.basePrice);
    }
    return matches;
  }, [selectedCategory, selectedPriceRange, sortOrder]);

  const hasActiveFilters =
    selectedCategory !== 'Todas' ||
    selectedPriceRange !== 'all' ||
    sortOrder !== 'default';

  const resetFilters = () => {
    setSelectedCategory('Todas');
    setSelectedPriceRange('all');
    setSortOrder('default');
  };

  const handleAddToCart = (
    service: ServiceItem,
    selectedVariations: Record<string, string>,
    unitPrice: number
  ) => {
    const cartKey = buildCartKey(service.id, selectedVariations);

    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      let next: CartItem[];
      if (existing) {
        next = prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        next = [
          ...prev,
          {
            cartKey,
            serviceId: service.id,
            name: service.name,
            category: service.category,
            image: service.image,
            unitPrice,
            quantity: 1,
            selectedVariations: { ...selectedVariations },
          },
        ];
      }

      const nextCount = next.reduce((sum, item) => sum + item.quantity, 0);
      setAddedToast({ serviceName: service.name, totalCount: nextCount });
      return next;
    });
  };

  const handleUpdateQuantity = (cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0912] text-[#F6F2EE]">
      <Header cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <Hero />

        <section
          id="catalogo"
          className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#F6F2EE] sm:text-3xl text-balance">
                Catálogo de Serviços
              </h2>
              <p className="mt-1.5 text-sm text-[#B8AFCB]">
                Escolha o serviço, ajuste as variações do seu equipamento e
                adicione ao carrinho.
              </p>
            </div>

            {cartCount > 0 && (
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="inline-flex min-h-[42px] items-center justify-between gap-3 rounded-lg border border-[#FF5C8D]/50 bg-[#1B132B] px-4 py-2 text-sm font-medium text-[#F6F2EE] transition-colors hover:border-[#FF5C8D] hover:bg-[#251A3B] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <ShoppingBag
                    className="h-4 w-4 text-[#FF9E5E]"
                    aria-hidden="true"
                  />
                  <span>
                    Fechar pedido ({cartCount}{' '}
                    {cartCount === 1 ? 'item' : 'itens'})
                  </span>
                </span>
                <span className="font-mono font-semibold text-[#FF9E5E] tabular-nums">
                  {formatBRL(cartTotal)}
                </span>
                <ArrowRight className="h-4 w-4 text-[#FF5C8D]" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            aria-label="Filtros do catálogo"
            className="mt-8 rounded-xl border border-[#261E3B] bg-[#130F1D] p-4 sm:p-5"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-end">
                <div>
                  <span className="block text-xs font-medium text-[#A89FB8] mb-2">
                    Categoria
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {CATEGORIES.map((category) => {
                      const active = selectedCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => setSelectedCategory(category)}
                          aria-pressed={active}
                          className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#FF9E5E] ${
                            active
                              ? 'bg-[#E11D5A] text-white'
                              : 'bg-[#1B162B] text-[#C6BED6] hover:bg-[#261E3B] hover:text-white'
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#A89FB8] mb-2">
                    Faixa de valor
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {PRICE_RANGES.map((range) => {
                      const active = selectedPriceRange === range.key;
                      return (
                        <button
                          key={range.key}
                          type="button"
                          onClick={() => setSelectedPriceRange(range.key)}
                          aria-pressed={active}
                          className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#FF9E5E] ${
                            active
                              ? 'bg-[#2E234A] text-[#F6F2EE] ring-1 ring-[#FF9E5E]'
                              : 'bg-[#1B162B] text-[#C6BED6] hover:bg-[#261E3B] hover:text-white'
                          }`}
                        >
                          {range.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#261E3B] pt-4 lg:border-t-0 lg:pt-0">
                <div className="flex items-center gap-2">
                  <label
                    htmlFor="sort-order"
                    className="inline-flex items-center gap-1.5 text-xs text-[#A89FB8] whitespace-nowrap"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ordenar:</span>
                  </label>
                  <select
                    id="sort-order"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                    className="min-h-[38px] rounded-lg border border-[#32274D] bg-[#1B162B] px-3 py-1.5 text-xs font-medium text-[#F6F2EE] focus:border-[#FF5C8D] focus:outline-none cursor-pointer"
                  >
                    <option value="default">Padrão</option>
                    <option value="price-asc">Menor valor</option>
                    <option value="price-desc">Maior valor</option>
                  </select>
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[#FF9E5E] transition-colors hover:bg-[#1E1730] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Limpar filtros</span>
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 border-t border-[#211A33] pt-3 text-xs text-[#A89FB8]">
              <span className="tabular-nums">
                {filteredServices.length}{' '}
                {filteredServices.length === 1
                  ? 'serviço encontrado'
                  : 'serviços encontrados'}
              </span>
            </div>
          </div>

          {filteredServices.length === 0 ? (
            <div className="mt-8 rounded-xl border border-[#261E3B] bg-[#130F1D] px-6 py-14 text-center">
              <p className="text-base font-semibold text-[#F6F2EE]">
                Nenhum serviço encontrado para esta combinação de filtros.
              </p>
              <p className="mt-1.5 text-sm text-[#A89FB8]">
                Limpe os filtros ativos para visualizar todo o catálogo da Evo
                Fix.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#E11D5A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#F43F73] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Mostrar todos os serviços</span>
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onAddToCart={handleAddToCart}
                  onInspect={(svc, vars) =>
                    setInspectedService({ service: svc, variations: vars })
                  }
                />
              ))}
            </div>
          )}
        </section>

        <HowItWorks />
      </main>

      <Footer />

      <ServiceDetailModal
        service={inspectedService?.service ?? null}
        initialVariations={inspectedService?.variations ?? {}}
        onClose={() => setInspectedService(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {addedToast && !isCartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 z-40 flex max-w-sm items-center justify-between gap-3 rounded-xl border border-[#3B2E5C] bg-[#181326]/95 p-3.5 shadow-xl backdrop-blur-md"
        >
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-[#F6F2EE]">
              {addedToast.serviceName} adicionado
            </p>
            <p className="text-xs text-[#A89FB8] tabular-nums">
              {addedToast.totalCount}{' '}
              {addedToast.totalCount === 1
                ? 'serviço no carrinho'
                : 'serviços no carrinho'}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setAddedToast(null);
                setIsCartOpen(true);
              }}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-[#E11D5A] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#F43F73] whitespace-nowrap cursor-pointer"
            >
              <span>Ver carrinho</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setAddedToast(null)}
              aria-label="Fechar aviso"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#A89FB8] hover:bg-[#261E3B] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
