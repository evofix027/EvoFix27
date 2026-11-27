export type ServiceCategory =
  | 'Computadores e Notebook'
  | 'Otimização Gamer'
  | 'Limpeza e Montagem';

export type PriceRangeKey = 'all' | 'up-to-130' | '131-to-170' | 'above-170';

export type SortOrder = 'default' | 'price-asc' | 'price-desc';

export type PaymentMethod = 'Pix' | 'Cartão de Crédito' | 'Cartão de Débito';

export interface VariationOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface VariationGroup {
  id: string;
  name: string;
  options: VariationOption[];
}

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  shortTag: string;
  description: string;
  highlights: string[];
  basePrice: number;
  estimatedTime: string;
  image: string;
  variations: VariationGroup[];
}

export interface CartItem {
  cartKey: string;
  serviceId: string;
  name: string;
  category: ServiceCategory;
  image: string;
  unitPrice: number;
  quantity: number;
  selectedVariations: Record<string, string>;
}

export const WHATSAPP_NUMBER = '5527988951452';
export const WHATSAPP_DISPLAY = '+55 27 98895-1452';

export const PAYMENT_METHODS: {
  id: PaymentMethod;
  label: string;
  detail: string;
}[] = [
  {
    id: 'Pix',
    label: 'Pix',
    detail: 'Aprovação imediata na entrega ou retirada',
  },
  {
    id: 'Cartão de Crédito',
    label: 'Cartão de Crédito',
    detail: 'Pagamento na maquininha ou link seguro',
  },
  {
    id: 'Cartão de Débito',
    label: 'Cartão de Débito',
    detail: 'Pagamento presencial na entrega',
  },
];

export const CATEGORIES: ('Todas' | ServiceCategory)[] = [
  'Todas',
  'Computadores e Notebook',
  'Otimização Gamer',
  'Limpeza e Montagem',
];

export const PRICE_RANGES: { key: PriceRangeKey; label: string }[] = [
  { key: 'all', label: 'Todos os valores' },
  { key: 'up-to-130', label: 'Até R$ 130' },
  { key: '131-to-170', label: 'R$ 131 a R$ 170' },
  { key: 'above-170', label: 'Acima de R$ 170' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'formatacao-simples',
    name: 'Formatação Simples',
    category: 'Computadores e Notebook',
    shortTag: 'Sistema limpo · Sem backup',
    description:
      'Formatação do Sistema, drivers e programas básicos (sem backup).',
    highlights: [
      'Instalação limpa do sistema operacional atualizado',
      'Instalação e atualização completa de drivers oficiais',
      'Pacote de programas essenciais (navegador, leitor PDF, compactador)',
      'Verificação de saúde básica do SSD/HD',
    ],
    basePrice: 120,
    estimatedTime: 'Entrega em até 24h',
    image: '/src/assets/images/service_formatacao_simples_1795701943692.jpg',
    variations: [
      {
        id: 'equipamento',
        name: 'Equipamento',
        options: [
          { id: 'notebook', label: 'Notebook', priceDelta: 0 },
          { id: 'desktop', label: 'PC Desktop', priceDelta: 0 },
        ],
      },
      {
        id: 'sistema',
        name: 'Sistema',
        options: [
          { id: 'win11', label: 'Windows 11', priceDelta: 0 },
          { id: 'win10', label: 'Windows 10', priceDelta: 0 },
        ],
      },
    ],
  },
  {
    id: 'formatacao-com-backup',
    name: 'Formatação com Backup',
    category: 'Computadores e Notebook',
    shortTag: 'Nuvem por 7 dias · 200GB ~ 500GB',
    description:
      'Formatação do Sistema, drivers e programas básicos, Backup dos arquivos previamente separados (200GB ~ 500GB), que serão disponibilizados na nuvem por 7 dias para o cliente fazer o download.',
    highlights: [
      'Backup seguro dos arquivos previamente separados (200GB ~ 500GB)',
      'Link privado na nuvem disponível por 7 dias para download',
      'Instalação limpa do sistema operacional e drivers oficiais',
      'Pacote de programas básicos pronto para uso',
    ],
    basePrice: 150,
    estimatedTime: 'Entrega em 24h a 48h',
    image: '/src/assets/images/service_formatacao_backup_1795701944249.jpg',
    variations: [
      {
        id: 'equipamento',
        name: 'Equipamento',
        options: [
          { id: 'notebook', label: 'Notebook', priceDelta: 0 },
          { id: 'desktop', label: 'PC Desktop', priceDelta: 0 },
        ],
      },
      {
        id: 'volume-backup',
        name: 'Volume de Backup',
        options: [
          { id: 'padrao-500', label: '200GB ~ 500GB (Incluso)', priceDelta: 0 },
          { id: 'extra-1tb', label: 'Até 1TB (+R$ 40)', priceDelta: 40 },
        ],
      },
    ],
  },
  {
    id: 'formatacao-performance-gamer',
    name: 'Formatação Performance Gamer',
    category: 'Otimização Gamer',
    shortTag: 'BIOS XMP / ReBAR · Teste térmico',
    description:
      'Sistema limpo sem processos inúteis, drivers oficiais instalados manualmente, ajuste de BIOS (XMP / Resizable BAR), otimização de FPS/latência e teste de estresse térmico. Máxima performance e estabilidade para o seu setup.',
    highlights: [
      'Sistema enxuto livre de bloatwares e processos em segundo plano',
      'Drivers de GPU, chipset e áudio instalados manualmente na versão ideal',
      'Ajuste fino de BIOS (perfil XMP/EXPO e Resizable BAR)',
      'Otimização de FPS, input lag e latência de rede',
      'Teste de estresse térmico e estabilidade sob carga máxima',
    ],
    basePrice: 200,
    estimatedTime: 'Bancada especializada · 24h a 48h',
    image: '/src/assets/images/service_performance_gamer_1795701945268.jpg',
    variations: [
      {
        id: 'plataforma',
        name: 'Plataforma',
        options: [
          { id: 'pc-gamer', label: 'PC Gamer (Desktop)', priceDelta: 0 },
          { id: 'notebook-gamer', label: 'Notebook Gamer', priceDelta: 0 },
        ],
      },
      {
        id: 'foco',
        name: 'Perfil de Uso',
        options: [
          { id: 'competitivo', label: 'Competitivo (FPS & Latência)', priceDelta: 0 },
          { id: 'streaming', label: 'Streaming & Criação', priceDelta: 0 },
        ],
      },
    ],
  },
  {
    id: 'limpeza-desktop-completa-gamer',
    name: 'Limpeza Desktop (Completa / Gamer)',
    category: 'Limpeza e Montagem',
    shortTag: 'Cable management · Pasta térmica',
    description:
      'Desmontagem total, organização de cabos (cable management) e pasta térmica de alta performance.',
    highlights: [
      'Desmontagem completa dos componentes e remoção profunda de poeira',
      'Limpeza de coolers, radiadores, filtros de poeira e contatos',
      'Organização profissional de cabos (cable management) para melhor fluxo de ar',
      'Aplicação de pasta térmica de alta performance',
    ],
    basePrice: 150,
    estimatedTime: 'Entrega em 24h a 48h',
    image: '/src/assets/images/service_limpeza_desktop_1795711386084.jpg',
    variations: [
      {
        id: 'porte-setup',
        name: 'Porte do Setup',
        options: [
          { id: 'padrao', label: 'Desktop Padrão', priceDelta: 0 },
          { id: 'gamer-full', label: 'PC Gamer / Full Tower (+R$ 50)', priceDelta: 50 },
        ],
      },
      {
        id: 'pasta-termica',
        name: 'Aplicação Térmica',
        options: [
          { id: 'cpu', label: 'Processador (Incluso)', priceDelta: 0 },
          { id: 'cpu-gpu', label: 'Processador + GPU (+R$ 50)', priceDelta: 50 },
        ],
      },
    ],
  },
  {
    id: 'limpeza-interna-notebook',
    name: 'Limpeza Interna de Notebook',
    category: 'Limpeza e Montagem',
    shortTag: 'Saídas de ar · Cooler · Pasta térmica',
    description:
      'Desmontagem, desobstrução das saídas de ar, limpeza do cooler e troca de pasta térmica.',
    highlights: [
      'Desmontagem segura da carcaça inferior e sistema de arrefecimento',
      'Desobstrução completa das aletas e saídas de ar',
      'Limpeza e lubrificação preventiva das ventoinhas (coolers)',
      'Substituição da pasta térmica ressecada por composto de alta performance',
    ],
    basePrice: 120,
    estimatedTime: 'Entrega em até 24h',
    image: '/src/assets/images/service_limpeza_notebook_1795711386618.jpg',
    variations: [
      {
        id: 'modelo-notebook',
        name: 'Categoria do Notebook',
        options: [
          { id: 'padrao', label: 'Uso Diário / Ultrabook', priceDelta: 0 },
          { id: 'gamer', label: 'Notebook Gamer (+R$ 40)', priceDelta: 40 },
        ],
      },
      {
        id: 'composto-termico',
        name: 'Pasta Térmica',
        options: [
          { id: 'alta-perf', label: 'Alta Performance (Inclusa)', priceDelta: 0 },
          { id: 'extrema', label: 'Condutividade Extrema (+R$ 20)', priceDelta: 20 },
        ],
      },
    ],
  },
  {
    id: 'montagem-pc-completo',
    name: 'Montagem de PC Completo (Padrão)',
    category: 'Limpeza e Montagem',
    shortTag: 'Peças do cliente · Sistema incluso',
    description:
      'Montagem do zero com peças fornecidas pelo cliente + instalação do sistema.',
    highlights: [
      'Montagem completa do zero com todas as peças fornecidas pelo cliente',
      'Organização limpa dos cabos internos e conferência de fluxo de ar',
      'Atualização básica de BIOS e verificação de reconhecimento de hardware',
      'Instalação do sistema operacional e drivers essenciais',
    ],
    basePrice: 150,
    estimatedTime: 'Bancada especializada · 24h a 48h',
    image: '/src/assets/images/service_montagem_pc_1795711387273.jpg',
    variations: [
      {
        id: 'complexidade',
        name: 'Configuração',
        options: [
          { id: 'padrao', label: 'PC Padrão / Escritório', priceDelta: 0 },
          { id: 'gamer', label: 'PC Gamer (+R$ 50)', priceDelta: 50 },
          { id: 'water-cooler', label: 'Com Water Cooler (+R$ 70)', priceDelta: 70 },
        ],
      },
      {
        id: 'sistema',
        name: 'Sistema Operacional',
        options: [
          { id: 'win11', label: 'Windows 11 (Incluso)', priceDelta: 0 },
          { id: 'win10', label: 'Windows 10 (Incluso)', priceDelta: 0 },
        ],
      },
    ],
  },
];

export function getServicePriceBounds(service: ServiceItem): {
  minPrice: number;
  maxPrice: number;
} {
  let minDelta = 0;
  let maxDelta = 0;

  for (const group of service.variations) {
    const deltas = group.options.map((o) => o.priceDelta);
    if (deltas.length > 0) {
      minDelta += Math.min(...deltas);
      maxDelta += Math.max(...deltas);
    }
  }

  return {
    minPrice: service.basePrice + minDelta,
    maxPrice: service.basePrice + maxDelta,
  };
}

export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function getDefaultVariations(service: ServiceItem): {
  labels: Record<string, string>;
  totalPrice: number;
} {
  const labels: Record<string, string> = {};
  let deltaSum = 0;

  for (const group of service.variations) {
    const firstOption = group.options[0];
    if (firstOption) {
      labels[group.name] = firstOption.label;
      deltaSum += firstOption.priceDelta;
    }
  }

  return {
    labels,
    totalPrice: service.basePrice + deltaSum,
  };
}

export function calculateServicePrice(
  service: ServiceItem,
  selectedLabels: Record<string, string>
): number {
  let delta = 0;
  for (const group of service.variations) {
    const chosenLabel = selectedLabels[group.name];
    const matched = group.options.find((opt) => opt.label === chosenLabel);
    if (matched) {
      delta += matched.priceDelta;
    }
  }
  return service.basePrice + delta;
}

export function buildCartKey(
  serviceId: string,
  selectedVariations: Record<string, string>
): string {
  const parts = Object.entries(selectedVariations)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}:${v}`);
  return `${serviceId}__${parts.join('|')}`;
}

export function buildWhatsAppOrderMessage(params: {
  customerName: string;
  paymentMethod: PaymentMethod;
  notes?: string;
  items: CartItem[];
  total: number;
}): string {
  const { customerName, paymentMethod, notes, items, total } = params;

  const lines: string[] = [
    '*Novo Pedido — Evo Fix*',
    '',
    `*Cliente:* ${customerName.trim()}`,
    `*Forma de pagamento:* ${paymentMethod}`,
    '',
    '*Serviços selecionados:*',
  ];

  items.forEach((item, index) => {
    const variationText = Object.entries(item.selectedVariations)
      .map(([group, val]) => `${group}: ${val}`)
      .join(' | ');
    const lineTotal = formatBRL(item.unitPrice * item.quantity);
    lines.push(
      `${index + 1}. *${item.quantity}x ${item.name}* (${variationText}) — ${lineTotal}`
    );
  });

  lines.push('');
  lines.push(`*Valor total:* ${formatBRL(total)}`);

  if (notes && notes.trim().length > 0) {
    lines.push('');
    lines.push(`*Observações do cliente:* ${notes.trim()}`);
  }

  lines.push('');
  lines.push('Aguardo a confirmação do atendimento!');

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
