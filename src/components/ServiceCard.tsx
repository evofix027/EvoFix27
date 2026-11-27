import { useState } from 'react';
import { Check, Laptop, Plus, Eye } from 'lucide-react';
import {
  ServiceItem,
  calculateServicePrice,
  formatBRL,
  getDefaultVariations,
  getServicePriceBounds,
} from '../data/services';

interface ServiceCardProps {
  service: ServiceItem;
  onAddToCart: (
    service: ServiceItem,
    selectedVariations: Record<string, string>,
    unitPrice: number
  ) => void;
  onInspect: (service: ServiceItem, selectedVariations: Record<string, string>) => void;
}

export function ServiceCard({
  service,
  onAddToCart,
  onInspect,
}: ServiceCardProps) {
  const [selectedVariations, setSelectedVariations] = useState<
    Record<string, string>
  >(() => getDefaultVariations(service).labels);
  const [justAdded, setJustAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const currentPrice = calculateServicePrice(service, selectedVariations);
  const { minPrice, maxPrice } = getServicePriceBounds(service);
  const hasRange = minPrice !== maxPrice;

  const handleSelectOption = (groupName: string, optionLabel: string) => {
    setSelectedVariations((prev) => ({
      ...prev,
      [groupName]: optionLabel,
    }));
  };

  const handleAdd = () => {
    onAddToCart(service, selectedVariations, currentPrice);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#2D2345] bg-[#161124] transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:border-[#493770]">
      <button
        type="button"
        onClick={() => onInspect(service, selectedVariations)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#1D1730] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF9E5E]"
        aria-label={`Ver detalhes de ${service.name}`}
      >
        {!imgError ? (
          <img
            src={service.image}
            alt={service.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#29173B] via-[#161124] to-[#3B192C] p-6 text-center">
            <Laptop className="h-10 w-10 text-[#FF9E5E]" aria-hidden="true" />
            <span className="mt-2 text-sm font-semibold text-[#F6F2EE]">
              {service.name}
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161124]/80 via-transparent to-transparent"
        />
      </button>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs text-[#A89FB8]">
          <span>{service.category}</span>
          <span aria-hidden="true">·</span>
          <span>{service.estimatedTime}</span>
        </div>

        <h3 className="mt-2 text-xl font-bold tracking-tight text-[#F6F2EE]">
          <button
            type="button"
            onClick={() => onInspect(service, selectedVariations)}
            className="text-left transition-colors duration-150 hover:text-[#FF9E5E] cursor-pointer"
          >
            {service.name}
          </button>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#C6BED6]">
          {service.description}
        </p>

        <div className="mt-5 space-y-3.5 border-t border-[#261E3B] pt-4">
          {service.variations.map((group) => (
            <div key={group.id}>
              <span className="block text-xs font-medium text-[#A89FB8] mb-1.5">
                {group.name}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {group.options.map((option) => {
                  const isActive =
                    selectedVariations[group.name] === option.label;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() =>
                        handleSelectOption(group.name, option.label)
                      }
                      aria-pressed={isActive}
                      className={`min-h-[34px] rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#FF9E5E] ${
                        isActive
                          ? 'bg-[#2E234A] text-[#F6F2EE] ring-1 ring-[#FF5C8D]'
                          : 'bg-[#0F0C18] text-[#A89FB8] hover:bg-[#1E1730] hover:text-[#F6F2EE]'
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

        <div className="mt-auto pt-6">
          <div className="border-t border-[#261E3B] pt-4">
            <div className="flex items-baseline justify-between gap-3">
              <div className="min-w-0">
                <span className="block text-xs text-[#A89FB8]">
                  {hasRange
                    ? `Faixa: ${formatBRL(minPrice)} – ${formatBRL(maxPrice)}`
                    : 'Valor do serviço'}
                </span>
                <span className="mt-0.5 block font-mono text-2xl font-semibold tracking-tight text-[#FF9E5E] tabular-nums">
                  {formatBRL(currentPrice)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onInspect(service, selectedVariations)}
                className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-[#C6BED6] transition-colors duration-150 hover:bg-[#1E1730] hover:text-[#FF9E5E] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9E5E]"
              >
                <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Detalhes</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className={`mt-3.5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9E5E] ${
                justAdded
                  ? 'bg-emerald-600 hover:bg-emerald-500'
                  : 'bg-[#E11D5A] hover:bg-[#F43F73]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Adicionado ao carrinho</span>
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Adicionar ao carrinho</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
