import { MessageCircle } from 'lucide-react';
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../data/services';

export function Footer() {
  const directWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Olá, Evo Fix! Gostaria de tirar uma dúvida sobre os serviços.'
  )}`;

  return (
    <footer
      id="contato"
      className="border-t border-[#261E3B] bg-[#0B0912] py-12"
    >
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <span className="font-display text-lg font-extrabold tracking-tight text-[#F6F2EE]">
            Evo Fix
          </span>
          <p className="mt-1.5 text-sm text-[#A89FB8]">
            Formatação, backup em nuvem, limpeza interna, montagem de PC e
            otimização gamer.
          </p>
          <p className="mt-2 text-xs text-[#8E84A3]">
            Pagamentos aceitos: Pix · Cartão de Crédito · Cartão de Débito
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 md:items-end">
          <a
            href={directWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#352952] bg-[#161124] px-4 py-2 text-sm font-medium text-[#F6F2EE] transition-colors hover:border-[#FF5C8D] hover:text-[#FF9E5E] whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 text-[#FF9E5E]" aria-hidden="true" />
            <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
          </a>
          <p className="text-xs text-[#8E84A3]">
            © {new Date().getFullYear()} Evo Fix. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
