import { useEffect, useState } from 'react';
import { Check, Laptop, Plus, X } from 'lucide-react';
import {
  ServiceItem,
  calculateServicePrice,
  formatBRL,
  getServicePriceBounds,
} from '../data/services';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  initialVariations: Record<string, string>;
  onClose: () => void;
  onAddToCart: (
    service: ServiceItem,
    selectedVariations: Record<string, string>,
    unitPrice: number
  ) => void;
}

export function ServiceDetailModal({
  service,
  initialVariations,
  onClose,
  onAddToCart,
}: ServiceDetailModalProps) {
  const [selectedVariations, setSelectedVariations] =
    useState<Record<string, string>>(initialVariations);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setSelectedVariations(initialVariations);
    setImgError(false);
  }, [service, initialVariations]);

  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  const currentPrice = calculateServicePrice(service, selectedVariations);
  const { minPrice, maxPrice } = getServicePriceBounds(service);
  const hasRange = minPrice !== maxPrice;

  const handleConfirmAdd = () => {
    onAddToCart(service, selectedVariations, currentPrice);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-service-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#342850] bg-[#141020] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B0912]/80 text-[#E4DDF2] transition-colors hover:bg-[#261E3B] hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-[#1D1730]">
          {!imgError ? (
            <img
              src={service.image}
              alt={service.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#29173B] to-[#3B192C]">
              <Laptop className="h-12 w-12 text-[#FF9E5E]" aria-hidden="true" />
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A89FB8]">
            <span>{service.category}</span>
            <span aria-hidden="true">·</span>
            <span>{service.estimatedTime}</span>
          </div>

          <h2
            id="modal-service-title"
            className="mt-2 text-2xl font-bold tracking-tight text-[#F6F2EE]"
          >
            {service.name}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-[#C6BED6]">
            {service.description}
          </p>

          <div className="mt-6">
            <h3 className="text-sm font-semibold text-[#F6F2EE]">
              O que está incluso neste serviço
            </h3>
            <ul className="mt-3 space-y-2">
              {service.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#D6CFE4]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9E5E]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 space-y-4 border-t border-[#261E3B] pt-5">
            {service.variations.map((group) => (
              <div key={group.id}>
                <span className="block text-xs font-medium text-[#A89FB8] mb-2">
                  {group.name}
                </span>
                <div className="flex flex-wrap gap-2">
                  {group.options.map((option) => {
                    const isActive =
                      selectedVariations[group.name] === option.label;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() =>
                          setSelectedVariations((prev) => ({
                            ...prev,
                            [group.name]: option.label,
                          }))
                        }
                        aria-pressed={isActive}
                        className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          isActive
                            ? 'bg-[#2E234A] text-white ring-1 ring-[#FF5C8D]'
                            : 'bg-[#0F0C18] text-[#B8AFCB] hover:bg-[#1E1730] hover:text-white'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#261E3B] pt-5">
            <div>
              <span className="block text-xs text-[#A89FB8]">
                {hasRange
                  ? `De ${formatBRL(minPrice)} a ${formatBRL(maxPrice)}`
                  : 'Valor selecionado'}
              </span>
              <span className="font-mono text-2xl font-semibold text-[#FF9E5E] tabular-nums">
                {formatBRL(currentPrice)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleConfirmAdd}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E11D5A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#F43F73] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Adicionar ao carrinho</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
