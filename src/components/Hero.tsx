import { useState } from 'react';
import { ArrowDownRight, Cpu } from 'lucide-react';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="inicio"
      className="relative border-b border-[#261E3B] bg-[#0B0912]"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="relative overflow-hidden rounded-2xl border border-[#2D2345] bg-[#141020]">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
            <div className="relative z-10 flex flex-col justify-between p-6 sm:p-10 lg:col-span-6 lg:p-12">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#FF9E5E]">
                  Evo Fix · Assistência Técnica Especializada
                </p>

                <h1 className="mt-4 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.08] tracking-tight text-[#F6F2EE] text-balance">
                  Seu computador rápido, limpo e pronto para máxima performance.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B8AFCB]">
                  Selecione os serviços de formatação, limpeza interna, montagem
                  de PC ou otimização gamer no catálogo abaixo e envie o pedido
                  completo direto para o nosso WhatsApp.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#catalogo"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E11D5A] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#F43F73] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9E5E]"
                  >
                    <span>Explorar serviços</span>
                    <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href="#como-funciona"
                    className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm font-medium text-[#E4DDF2] transition-colors duration-150 hover:text-[#FF9E5E] whitespace-nowrap shrink-0"
                  >
                    Como funciona o pedido
                  </a>
                </div>
              </div>

              <div className="mt-10 border-t border-[#2D2345] pt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#A89FB8]">
                <span>Formatação &amp; Backup</span>
                <span aria-hidden="true">·</span>
                <span>Limpeza &amp; Pasta Térmica</span>
                <span aria-hidden="true">·</span>
                <span>Montagem &amp; Otimização Gamer</span>
              </div>
            </div>

            <div className="relative min-h-[260px] sm:min-h-[340px] lg:col-span-6 lg:min-h-full">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_evofix_vice_1795701943388.jpg"
                  alt="Bancada de assistência técnica da Evo Fix ao entardecer com hardware e notebooks"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover lg:absolute lg:inset-0"
                />
              ) : (
                <div className="flex h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#2B1539] via-[#171126] to-[#3A192D] p-8 text-center">
                  <Cpu className="h-12 w-12 text-[#FF9E5E]" aria-hidden="true" />
                  <span className="mt-3 text-sm font-medium text-[#F6F2EE]">
                    Evo Fix Hardware Lab
                  </span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141020] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#141020] lg:via-[#141020]/30 lg:to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
