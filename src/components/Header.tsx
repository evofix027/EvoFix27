import { ShoppingBag } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#261E3B] bg-[#0B0912]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="font-display text-xl font-extrabold tracking-tight text-[#F6F2EE] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5C8D]"
        >
          Evo Fix
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B8AFCB]"
        >
          <a
            href="#catalogo"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F6F2EE] hover:underline hover:underline-offset-8 hover:decoration-[#FF5C8D]"
          >
            Serviços
          </a>
          <a
            href="#como-funciona"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F6F2EE] hover:underline hover:underline-offset-8 hover:decoration-[#FF5C8D]"
          >
            Como funciona
          </a>
          <a
            href="#garantia"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F6F2EE] hover:underline hover:underline-offset-8 hover:decoration-[#FF5C8D]"
          >
            Garantia
          </a>
          <a
            href="#contato"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F6F2EE] hover:underline hover:underline-offset-8 hover:decoration-[#FF5C8D]"
          >
            Contato
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir carrinho com ${cartCount} ${cartCount === 1 ? 'serviço' : 'serviços'}`}
            className="inline-flex min-h-[40px] items-center gap-2.5 rounded-lg bg-[#E11D5A] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#F43F73] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9E5E]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Carrinho</span>
            {cartCount > 0 && (
              <span className="font-mono text-xs font-semibold tabular-nums bg-black/25 px-1.5 py-0.5 rounded">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
