export type StatusPedido = "a_separar" | "preparando" | "entregue" | "pos_venda";

export type FormaEnvio = "correio" | "excursao_bras" | "transportadora";

export interface Cliente {
  id: string;
  nomeRazaoSocial: string;
  cnpjCpf: string;
  telefoneWhatsapp: string;
  email: string;
  inscricaoEstadual: string;
  cep: string;
  endereco: string;
  numero: string;
  bairro: string;
  cidade: string;
  estado: string;
  formaEnvioPadrao: FormaEnvio;
  observacoes: string;
  criadoEm: string;
}

export interface Pedido {
  id: string;
  clienteId: string;
  dataPedido: string;
  descricaoPedido: string;
  valorPedido: number;
  formaEnvio: FormaEnvio;
  formaPagamento: string;
  codigoRastreio: string;
  status: StatusPedido;
  prazoEnvio: string; // data limite (7 a 10 dias úteis)
  dataEntregue: string | null;
  posVendaContatado: boolean;
  observacoes: string;
  criadoEm: string;
  atualizadoEm: string;
}

export const STATUS_LABELS: Record<StatusPedido, string> = {
  a_separar: "A Separar",
  preparando: "Preparando",
  entregue: "Entregue",
  pos_venda: "Pós-Venda",
};

export const STATUS_COLORS: Record<StatusPedido, string> = {
  a_separar: "#F0997B",
  preparando: "#F5B95A",
  entregue: "#5DCAA5",
  pos_venda: "#82C3F2",
};

export const FORMA_ENVIO_LABELS: Record<FormaEnvio, string> = {
  correio: "Correio (SuperFrete)",
  excursao_bras: "Excursão no Brás",
  transportadora: "Transportadora",
};
