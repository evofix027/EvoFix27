import { Instagram, MessageCircle } from 'lucide-react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DIRECT_URL,
  WHATSAPP_DISPLAY,
} from '../data/services';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer
      id="contato"
      className="border-t border-[#261E3B] bg-[#0B0912] py-12"
    >
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <a
            href="#inicio"
            aria-label="Evo Fix 027 — Voltar ao topo"
            className="inline-flex items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5C8D]"
          >
            <BrandLogo
              imgClassName="h-20 w-auto rounded-xl border border-[#2D2345]/80 object-contain sm:h-24"
              textClassName="font-display text-lg font-extrabold tracking-tight text-[#F6F2EE]"
            />
          </a>
          <p className="mt-3 text-sm text-[#A89FB8]">
            Formatação, backup em nuvem, limpeza interna, montagem de PC e
            otimização gamer.
          </p>
          <p className="mt-2 text-xs text-[#8E84A3]">
            Pagamentos aceitos: Pix · Cartão de Crédito · Cartão de Débito
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 md:items-end">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#352952] bg-[#161124] px-4 py-2 text-sm font-medium text-[#F6F2EE] transition-colors hover:border-[#FF5C8D] hover:text-[#FF9E5E] whitespace-nowrap"
            >
              <Instagram className="h-4 w-4 text-[#FF5C8D]" aria-hidden="true" />
              <span>Instagram: {INSTAGRAM_HANDLE}</span>
            </a>
            <a
              href={WHATSAPP_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#352952] bg-[#161124] px-4 py-2 text-sm font-medium text-[#F6F2EE] transition-colors hover:border-[#FF5C8D] hover:text-[#FF9E5E] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 text-[#FF9E5E]" aria-hidden="true" />
              <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
            </a>
          </div>
          <p className="text-xs text-[#8E84A3]">
            © {new Date().getFullYear()} Evo Fix. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
