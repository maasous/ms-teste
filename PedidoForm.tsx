"use client";

import { useState, useEffect } from "react";
import { Pedido, FormaEnvio, FORMA_ENVIO_LABELS, StatusPedido } from "@/lib/types";
import { gerarId, calcularPrazoEnvio } from "@/lib/storage";
import { useData } from "@/lib/data-context";
import { X } from "lucide-react";

interface Props {
  pedido?: Pedido | null;
  onSave: (p: Pedido) => void;
  onClose: () => void;
}

export default function PedidoForm({ pedido, onSave, onClose }: Props) {
  const { clientes } = useData();
  const hoje = new Date().toISOString().slice(0, 10);

  const [clienteId, setClienteId] = useState(pedido?.clienteId ?? "");
  const [dataPedido, setDataPedido] = useState(pedido?.dataPedido ?? hoje);
  const [descricaoPedido, setDescricaoPedido] = useState(pedido?.descricaoPedido ?? "");
  const [valorPedido, setValorPedido] = useState(pedido?.valorPedido?.toString() ?? "");
  const [formaEnvio, setFormaEnvio] = useState<FormaEnvio>(pedido?.formaEnvio ?? "correio");
  const [formaPagamento, setFormaPagamento] = useState(pedido?.formaPagamento ?? "pix");
  const [codigoRastreio, setCodigoRastreio] = useState(pedido?.codigoRastreio ?? "");
  const [observacoes, setObservacoes] = useState(pedido?.observacoes ?? "");

  useEffect(() => {
    if (pedido?.clienteId) setClienteId(pedido.clienteId);
  }, [pedido]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!clienteId) {
      alert("Selecione um cliente.");
      return;
    }
    const novo: Pedido = {
      id: pedido?.id ?? gerarId(),
      clienteId,
      dataPedido,
      descricaoPedido,
      valorPedido: parseFloat(valorPedido) || 0,
      formaEnvio,
      formaPagamento,
      codigoRastreio,
      status: pedido?.status ?? "a_separar",
      prazoEnvio: pedido?.prazoEnvio ?? calcularPrazoEnvio(dataPedido, 10),
      dataEntregue: pedido?.dataEntregue ?? null,
      posVendaContatado: pedido?.posVendaContatado ?? false,
      observacoes,
      criadoEm: pedido?.criadoEm ?? new Date().toISOString(),
      atualizadoEm: new Date().toISOString(),
    };
    onSave(novo);
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 sticky top-0 bg-white">
          <h2 className="font-semibold text-lg text-neutral-900">
            {pedido ? "Editar Pedido" : "Novo Pedido"}
          </h2>
          <button onClick={onClose} className="text-neutral-400 hover:text-neutral-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <div>
            <label className="text-sm font-medium text-neutral-700">Cliente *</label>
            <select
              required
              value={clienteId}
              onChange={(e) => setClienteId(e.target.value)}
              className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
            >
              <option value="">Selecione um cliente...</option>
              {clientes.map((c) => (
                <option key={c.id} value={c.id}>{c.nomeRazaoSocial}</option>
              ))}
            </select>
            {clientes.length === 0 && (
              <p className="text-xs text-amber-600 mt-1">
                Cadastre um cliente primeiro na aba CRM.
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-neutral-700">Data do pedido</label>
              <input
                type="date"
                value={dataPedido}
                onChange={(e) => setDataPedido(e.target.value)}
                className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-neutral-700">Valor do pedido (R$)</label>
              <input
                type="number"
                step="0.01"
                value={valorPedido}
                onChange={(e) => setValorPedido(e.target.value)}
                className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-neutral-700">Descrição do pedido</label>
            <textarea
              value={descricaoPedido}
              onChange={(e) => setDescricaoPedido(e.target.value)}
              rows={3}
              placeholder="Ex: 100 Stitch 25cm, 50 Pokémon..."
              className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-neutral-700">Forma de envio</label>
              <select
                value={formaEnvio}
                onChange={(e) => setFormaEnvio(e.target.value as FormaEnvio)}
                className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
              >
                {Object.entries(FORMA_ENVIO_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-neutral-700">Forma de pagamento</label>
              <input
                value={formaPagamento}
                onChange={(e) => setFormaPagamento(e.target.value)}
                placeholder="pix, cartão 3x..."
                className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
              />
            </div>
          </div>

          {formaEnvio === "correio" && (
            <div>
              <label className="text-sm font-medium text-neutral-700">
                Código de rastreio (SuperFrete)
              </label>
              <input
                value={codigoRastreio}
                onChange={(e) => setCodigoRastreio(e.target.value)}
                placeholder="AB123456789BR"
                className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
              />
            </div>
          )}

          <div>
            <label className="text-sm font-medium text-neutral-700">Observações</label>
            <textarea
              value={observacoes}
              onChange={(e) => setObservacoes(e.target.value)}
              rows={2}
              className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100 rounded-lg"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-rose-500 hover:bg-rose-600 rounded-lg"
            >
              Salvar Pedido
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
