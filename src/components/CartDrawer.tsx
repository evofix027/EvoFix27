import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  CreditCard,
  MessageCircle,
  Minus,
  Plus,
  QrCode,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  CartItem,
  PAYMENT_METHODS,
  PaymentMethod,
  WHATSAPP_DISPLAY,
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  formatBRL,
} from '../data/services';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Pix');
  const [notes, setNotes] = useState('');
  const [nameError, setNameError] = useState('');
  const [orderSent, setOrderSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  const total = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const isNameValid = customerName.trim().length >= 2;

  const orderMessage = buildWhatsAppOrderMessage({
    customerName: customerName || 'Cliente',
    paymentMethod,
    notes,
    items,
    total,
  });
  const whatsappUrl = buildWhatsAppUrl(orderMessage);

  useEffect(() => {
    if (!isOpen) {
      setOrderSent(false);
      setCopied(false);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleInvalidSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isNameValid) {
      setNameError('Informe seu nome completo para enviar o pedido.');
      nameInputRef.current?.focus();
    }
  };

  const handleCopySummary = async () => {
    if (!isNameValid) {
      setNameError('Informe seu nome antes de copiar o resumo.');
      nameInputRef.current?.focus();
      return;
    }
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-[#2D2345] bg-[#110D1A] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#261E3B] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#FF9E5E]" aria-hidden="true" />
            <h2
              id="cart-drawer-title"
              className="text-lg font-bold tracking-tight text-[#F6F2EE]"
            >
              Seu Carrinho
            </h2>
            {totalCount > 0 && (
              <span className="font-mono text-xs text-[#A89FB8] tabular-nums">
                ({totalCount} {totalCount === 1 ? 'serviço' : 'serviços'})
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#B8AFCB] transition-colors hover:bg-[#1E1730] hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#2D2345] bg-[#181326]">
              <ShoppingBag
                className="h-6 w-6 text-[#A89FB8]"
                aria-hidden="true"
              />
            </div>
            <h3 className="mt-4 text-base font-semibold text-[#F6F2EE]">
              Seu carrinho está vazio
            </h3>
            <p className="mt-1.5 max-w-xs text-sm text-[#A89FB8]">
              Adicione um ou mais serviços do catálogo para montar seu pedido e
              enviar pelo WhatsApp.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex min-h-[42px] items-center rounded-lg bg-[#E11D5A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#F43F73] cursor-pointer"
            >
              Ver serviços disponíveis
            </button>
          </div>
        ) : (
          <div className="flex flex-1 flex-col overflow-y-auto">
            <div className="divide-y divide-[#261E3B] px-6">
              {items.map((item) => {
                const variationSummary = Object.entries(
                  item.selectedVariations
                )
                  .map(([group, value]) => `${group}: ${value}`)
                  .join(' · ');

                return (
                  <div key={item.cartKey} className="py-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold text-[#F6F2EE]">
                          {item.name}
                        </h3>
                        {variationSummary && (
                          <p className="mt-1 text-xs leading-relaxed text-[#A89FB8]">
                            {variationSummary}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartKey)}
                        aria-label={`Remover ${item.name}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#A89FB8] transition-colors hover:bg-[#231B36] hover:text-[#FF5C8D] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-[#2D2345] bg-[#181326]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.cartKey, -1)}
                          aria-label={`Diminuir quantidade de ${item.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center text-[#E4DDF2] transition-colors hover:bg-[#251E3A] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="font-mono min-w-[2rem] text-center text-xs font-semibold text-[#F6F2EE] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.cartKey, 1)}
                          aria-label={`Aumentar quantidade de ${item.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center text-[#E4DDF2] transition-colors hover:bg-[#251E3A] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="font-mono text-sm font-semibold text-[#FF9E5E] tabular-nums">
                        {formatBRL(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-2 flex items-center justify-between border-y border-[#261E3B] bg-[#161124] px-6 py-4">
              <span className="text-sm font-medium text-[#C6BED6]">
                Total estimado
              </span>
              <span className="font-mono text-xl font-semibold text-[#FF9E5E] tabular-nums">
                {formatBRL(total)}
              </span>
            </div>

            <form
              onSubmit={handleInvalidSubmit}
              className="space-y-5 px-6 py-5"
              noValidate
            >
              <div>
                <label
                  htmlFor="customer-name"
                  className="block text-sm font-medium text-[#F6F2EE]"
                >
                  Seu nome <span className="text-[#FF5C8D]">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="customer-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    if (nameError && e.target.value.trim().length >= 2) {
                      setNameError('');
                    }
                  }}
                  placeholder="Digite seu nome completo"
                  className="mt-1.5 w-full rounded-lg border border-[#352952] bg-[#181326] px-3.5 py-2.5 text-sm text-[#F6F2EE] placeholder-[#7F7594] transition-colors focus:border-[#FF5C8D] focus:outline-none"
                />
                {nameError && (
                  <p className="mt-1.5 text-xs font-medium text-[#FF6B8B]">
                    {nameError}
                  </p>
                )}
              </div>

              <div>
                <span className="block text-sm font-medium text-[#F6F2EE]">
                  Forma de pagamento <span className="text-[#FF5C8D]">*</span>
                </span>
                <div className="mt-2 space-y-2">
                  {PAYMENT_METHODS.map((method) => {
                    const selected = paymentMethod === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        aria-pressed={selected}
                        className={`flex w-full items-center justify-between rounded-lg border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#FF5C8D] bg-[#251C3D] text-[#F6F2EE]'
                            : 'border-[#2D2345] bg-[#181326] text-[#C6BED6] hover:border-[#493770]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {method.id === 'Pix' ? (
                            <QrCode
                              className={`h-4 w-4 shrink-0 ${
                                selected ? 'text-[#FF9E5E]' : 'text-[#A89FB8]'
                              }`}
                              aria-hidden="true"
                            />
                          ) : (
                            <CreditCard
                              className={`h-4 w-4 shrink-0 ${
                                selected ? 'text-[#FF9E5E]' : 'text-[#A89FB8]'
                              }`}
                              aria-hidden="true"
                            />
                          )}
                          <div>
                            <span className="block text-sm font-semibold">
                              {method.label}
                            </span>
                            <span className="block text-xs text-[#A89FB8]">
                              {method.detail}
                            </span>
                          </div>
                        </div>

                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                            selected
                              ? 'border-[#FF5C8D] bg-[#FF5C8D] text-white'
                              : 'border-[#544675]'
                          }`}
                          aria-hidden="true"
                        >
                          {selected && <Check className="h-3 w-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="customer-notes"
                  className="block text-sm font-medium text-[#F6F2EE]"
                >
                  Observação <span className="text-xs font-normal text-[#A89FB8]">(opcional)</span>
                </label>
                <textarea
                  id="customer-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex: Modelo do notebook, horário preferido ou dúvida técnica"
                  className="mt-1.5 w-full resize-none rounded-lg border border-[#352952] bg-[#181326] px-3.5 py-2 text-sm text-[#F6F2EE] placeholder-[#7F7594] transition-colors focus:border-[#FF5C8D] focus:outline-none"
                />
              </div>

              <div className="space-y-2.5 pt-1">
                {isNameValid ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOrderSent(true)}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#E11D5A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#F43F73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9E5E]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Fechar pedido no WhatsApp</span>
                  </a>
                ) : (
                  <button
                    type="submit"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#E11D5A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#F43F73] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9E5E]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Fechar pedido no WhatsApp</span>
                  </button>
                )}

                <div className="flex items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#C6BED6] transition-colors hover:text-[#FF9E5E] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-400">Resumo copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copiar resumo do pedido</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onClearCart}
                    className="inline-flex min-h-[38px] items-center text-xs font-medium text-[#A89FB8] transition-colors hover:text-[#FF6B8B] cursor-pointer"
                  >
                    Limpar carrinho
                  </button>
                </div>

                {orderSent && (
                  <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/30 p-3 text-xs leading-relaxed text-emerald-200">
                    Resumo preparado para o WhatsApp ({WHATSAPP_DISPLAY}). Caso
                    a conversa não tenha aberto automaticamente, clique em
                    &ldquo;Fechar pedido no WhatsApp&rdquo; ou copie o resumo
                    acima.
                  </div>
                )}
              </div>
            </form>
          </div>
        )}
      </aside>
    </div>
  );
}
