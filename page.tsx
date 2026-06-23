"use client";

import { useState } from "react";
import { useData } from "@/lib/data-context";
import { Pedido, StatusPedido, STATUS_LABELS, STATUS_COLORS } from "@/lib/types";
import PedidoCard from "@/components/PedidoCard";
import PedidoForm from "@/components/PedidoForm";
import { Plus } from "lucide-react";

const COLUNAS: StatusPedido[] = ["a_separar", "preparando", "entregue", "pos_venda"];

export default function PedidosPage() {
  const { pedidos, addPedido, updatePedido } = useData();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Pedido | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  function handleSave(p: Pedido) {
    if (editing) updatePedido(p);
    else addPedido(p);
    setShowForm(false);
    setEditing(null);
  }

  function handleDrop(status: StatusPedido) {
    if (!draggingId) return;
    const pedido = pedidos.find((p) => p.id === draggingId);
    if (!pedido) return;
    const atualizado: Pedido = {
      ...pedido,
      status,
      dataEntregue: status === "entregue" ? new Date().toISOString().slice(0, 10) : pedido.dataEntregue,
      atualizadoEm: new Date().toISOString(),
    };
    updatePedido(atualizado);
    setDraggingId(null);
  }

  const totalValor = pedidos.reduce((acc, p) => acc + p.valorPedido, 0);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-neutral-900">Controle de Pedidos</h1>
          <p className="text-sm text-neutral-500 mt-1">
            {pedidos.length} pedidos · R$ {totalValor.toLocaleString("pt-BR", { minimumFractionDigits: 2 })} em carteira
          </p>
        </div>
        <button
          onClick={() => { setEditing(null); setShowForm(true); }}
          className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white text-sm font-medium px-4 py-2 rounded-lg"
        >
          <Plus className="w-4 h-4" /> Novo Pedido
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {COLUNAS.map((status) => {
          const itens = pedidos.filter((p) => p.status === status);
          const valorColuna = itens.reduce((acc, p) => acc + p.valorPedido, 0);
          return (
            <div
              key={status}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(status)}
              className="bg-neutral-100/60 rounded-xl p-3 min-h-[400px]"
            >
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: STATUS_COLORS[status] }}
                  />
                  <span className="text-sm font-medium text-neutral-700">
                    {STATUS_LABELS[status]}
                  </span>
                  <span className="text-xs text-neutral-400">({itens.length})</span>
                </div>
              </div>
              <p className="text-xs text-neutral-400 px-1 mb-3">
                R$ {valorColuna.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </p>
              <div className="space-y-2">
                {itens.map((p) => (
                  <PedidoCard
                    key={p.id}
                    pedido={p}
                    onDragStart={setDraggingId}
                    onEdit={(ped) => { setEditing(ped); setShowForm(true); }}
                  />
                ))}
                {itens.length === 0 && (
                  <p className="text-xs text-neutral-400 text-center py-8">Nenhum pedido aqui</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {showForm && (
        <PedidoForm
          pedido={editing}
          onSave={handleSave}
          onClose={() => { setShowForm(false); setEditing(null); }}
        />
      )}
    </div>
  );
}
