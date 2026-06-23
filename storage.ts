import { Cliente, Pedido } from "./types";

const CLIENTES_KEY = "encantada_clientes";
const PEDIDOS_KEY = "encantada_pedidos";

export function loadClientes(): Cliente[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(CLIENTES_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveClientes(clientes: Cliente[]) {
  localStorage.setItem(CLIENTES_KEY, JSON.stringify(clientes));
}

export function loadPedidos(): Pedido[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(PEDIDOS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function savePedidos(pedidos: Pedido[]) {
  localStorage.setItem(PEDIDOS_KEY, JSON.stringify(pedidos));
}

export function gerarId(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export function calcularPrazoEnvio(dataPedido: string, diasUteis: number = 10): string {
  const data = new Date(dataPedido);
  let dias = 0;
  while (dias < diasUteis) {
    data.setDate(data.getDate() + 1);
    const diaSemana = data.getDay();
    if (diaSemana !== 0 && diaSemana !== 6) {
      dias++;
    }
  }
  return data.toISOString().slice(0, 10);
}
