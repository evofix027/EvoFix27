export function HowItWorks() {
  const steps = [
    {
      number: '01.',
      title: 'Escolha os serviços e variações',
      description:
        'Selecione no catálogo o tipo de formatação ou otimização ideal para o seu notebook ou PC desktop e adicione ao carrinho.',
    },
    {
      number: '02.',
      title: 'Informe seu nome e pagamento',
      description:
        'Abra o carrinho, revise os itens selecionados, informe seu nome e escolha pagar via Pix, Cartão de Crédito ou Débito.',
    },
    {
      number: '03.',
      title: 'Envio direto para o WhatsApp',
      description:
        'Ao fechar o pedido, todo o resumo vai formatado diretamente para o WhatsApp da Evo Fix para agendarmos sua bancada.',
    },
  ];

  const guarantees = [
    {
      title: 'Backup protegido por 7 dias',
      detail:
        'Na Formatação com Backup, seus arquivos previamente separados ficam disponíveis em link privado na nuvem por 7 dias completos.',
    },
    {
      title: 'Drivers oficiais e BIOS testada',
      detail:
        'Nada de instaladores genéricos: na Performance Gamer, aplicamos drivers oficiais manualmente com validação térmica sob estresse.',
    },
    {
      title: 'Transparência no atendimento',
      detail:
        'Você já sabe o valor exato antes de iniciar o atendimento, sem taxas ocultas ou surpresas na entrega.',
    },
  ];

  return (
    <section
      id="como-funciona"
      className="border-t border-[#261E3B] bg-[#0F0C18] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#F6F2EE] sm:text-3xl text-balance">
            Atendimento direto, sem burocracia
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#B8AFCB] sm:text-base">
            Do catálogo ao agendamento na bancada em três passos simples.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="border-t border-[#2D2345] pt-5"
            >
              <span className="font-mono text-sm font-semibold text-[#FF9E5E]">
                {step.number}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-[#F6F2EE]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B8AFCB]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div id="garantia" className="mt-16 border-t border-[#261E3B] pt-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl font-bold tracking-tight text-[#F6F2EE] text-balance">
                Padrão Evo Fix de bancada
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#B8AFCB]">
                Cuidado técnico com seus arquivos, temperatura e estabilidade do
                sistema.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-8">
              {guarantees.map((item) => (
                <div key={item.title} className="space-y-2">
                  <h3 className="text-sm font-semibold text-[#F6F2EE]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A89FB8]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
