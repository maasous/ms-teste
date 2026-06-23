"use client";

import { Pedido, StatusPedido, FORMA_ENVIO_LABELS } from "@/lib/types";
import { useData } from "@/lib/data-context";
import { Truck, Phone, Pencil, AlertTriangle, MessageCircle } from "lucide-react";

interface Props {
  pedido: Pedido;
  onDragStart: (id: string) => void;
  onEdit: (p: Pedido) => void;
}

function diasRestantes(prazo: string) {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const dataPrazo = new Date(prazo);
  const diff = Math.ceil((dataPrazo.getTime() - hoje.getTime()) / (1000 * 60 * 60 * 24));
  return diff;
}

export default function PedidoCard({ pedido, onDragStart, onEdit }: Props) {
  const { clientes } = useData();
  const cliente = clientes.find((c) => c.id === pedido.clienteId);
  const dias = diasRestantes(pedido.prazoEnvio);
  const atrasado = dias < 0 && pedido.status !== "entregue" && pedido.status !== "pos_venda";
  const urgente = dias >= 0 && dias <= 2 && pedido.status !== "entregue" && pedido.status !== "pos_venda";

  return (
    <div
      draggable
      onDragStart={() => onDragStart(pedido.id)}
      className="bg-white border border-neutral-200 rounded-lg p-3 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-sm font-medium text-neutral-900 truncate">
            {cliente?.nomeRazaoSocial ?? "Cliente removido"}
          </p>
          <p className="text-xs text-neutral-400 mt-0.5">
            {new Date(pedido.dataPedido).toLocaleDateString("pt-BR")}
          </p>
        </div>
        <button
          onClick={() => onEdit(pedido)}
          className="text-neutral-300 hover:text-rose-600 flex-shrink-0"
        >
          <Pencil className="w-3.5 h-3.5" />
        </button>
      </div>

      {pedido.descricaoPedido && (
        <p className="text-xs text-neutral-500 mt-2 line-clamp-2">{pedido.descricaoPedido}</p>
      )}

      <div className="flex items-center justify-between mt-3">
        <span className="text-sm font-semibold text-neutral-900">
          R$ {pedido.valorPedido.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
        </span>
        <span className="flex items-center gap-1 text-xs text-neutral-400">
          <Truck className="w-3 h-3" /> {FORMA_ENVIO_LABELS[pedido.formaEnvio].split(" ")[0]}
        </span>
      </div>

      {pedido.status !== "pos_venda" && pedido.status !== "entregue" && (
        <div className={`mt-2 flex items-center gap-1 text-xs rounded px-2 py-1 ${
          atrasado ? "bg-red-50 text-red-600" : urgente ? "bg-amber-50 text-amber-700" : "text-neutral-400"
        }`}>
          {(atrasado || urgente) && <AlertTriangle className="w-3 h-3" />}
          {atrasado
            ? `Atrasado ${Math.abs(dias)}d`
            : `Prazo: ${dias}d (${new Date(pedido.prazoEnvio).toLocaleDateString("pt-BR")})`}
        </div>
      )}

      {pedido.status === "pos_venda" && (
        <div className="mt-2 flex items-center gap-1 text-xs text-blue-600">
          <MessageCircle className="w-3 h-3" />
          {pedido.posVendaContatado ? "Cliente contatado" : "Aguardando contato"}
        </div>
      )}

      {cliente?.telefoneWhatsapp && (
        <a
          href={`https://wa.me/55${cliente.telefoneWhatsapp.replace(/\D/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 flex items-center gap-1 text-xs text-green-600 hover:underline"
          onClick={(e) => e.stopPropagation()}
        >
          <Phone className="w-3 h-3" /> WhatsApp
        </a>
      )}
    </div>
  );
}
