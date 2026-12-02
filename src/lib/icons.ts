import { BarChart3, Building2, Clapperboard, HardHat, Map, Megaphone, MessagesSquare, MonitorSmartphone, UserRound, type LucideIcon } from 'lucide-react';

/** Ícone de cada categoria do blog. */
export const CATEGORY_ICON: Record<string, LucideIcon> = {
  'trafego-pago': Megaphone,
  'video-imobiliario': Clapperboard,
  'leads-e-atendimento': MessagesSquare,
  'gestao-comercial': BarChart3,
};

/** Ícone de cada serviço das páginas de solução. */
export const SERVICO_ICON: Record<string, LucideIcon> = {
  'trafego-pago': Megaphone,
  'video-imobiliario': Clapperboard,
  site: MonitorSmartphone,
};

/** Ícone de cada público atendido. */
export const PUBLICO_ICON: Record<string, LucideIcon> = {
  imobiliarias: Building2,
  corretores: UserRound,
  incorporadoras: HardHat,
  loteadoras: Map,
};
