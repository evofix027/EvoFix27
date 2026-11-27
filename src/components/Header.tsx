import { Instagram, MessageCircle, ShoppingBag } from 'lucide-react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DIRECT_URL,
} from '../data/services';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#261E3B] bg-[#0B0912]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-8 px-4 sm:h-20 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          aria-label="Evo Fix 027 — Ir para o início"
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5C8D]"
        >
          <BrandLogo imgClassName="h-12 w-auto rounded-lg border border-[#2D2345]/80 object-contain sm:h-14" />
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

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram da Evo Fix (${INSTAGRAM_HANDLE})`}
            title={`Instagram ${INSTAGRAM_HANDLE}`}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#352952] bg-[#161124] px-3 py-2 text-sm font-medium text-[#E4DDF2] transition-colors duration-150 hover:border-[#FF5C8D] hover:text-[#FF9E5E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9E5E]"
          >
            <Instagram className="h-4 w-4 shrink-0 text-[#FF5C8D]" aria-hidden="true" />
            <span className="hidden lg:inline">{INSTAGRAM_HANDLE}</span>
          </a>

          <a
            href={WHATSAPP_DIRECT_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Conversar com a Evo Fix no WhatsApp"
            title="Conversar no WhatsApp"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#352952] bg-[#161124] px-3 py-2 text-sm font-medium text-[#E4DDF2] transition-colors duration-150 hover:border-[#FF5C8D] hover:text-[#FF9E5E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9E5E]"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-[#FF9E5E]" aria-hidden="true" />
            <span className="hidden lg:inline">WhatsApp</span>
          </a>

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
