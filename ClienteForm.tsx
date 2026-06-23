"use client";

import { useState, useEffect } from "react";
import { Cliente, FormaEnvio, FORMA_ENVIO_LABELS } from "@/lib/types";
import { gerarId } from "@/lib/storage";
import { X } from "lucide-react";

const ESTADOS = [
  "AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB",
  "PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO",
];

interface Props {
  cliente?: Cliente | null;
  onSave: (c: Cliente) => void;
  onClose: () => void;
}

const EMPTY: Omit<Cliente, "id" | "criadoEm"> = {
  nomeRazaoSocial: "",
  cnpjCpf: "",
  telefoneWhatsapp: "",
  email: "",
  inscricaoEstadual: "",
  cep: "",
  endereco: "",
  numero: "",
  bairro: "",
  cidade: "",
  estado: "SP",
  formaEnvioPadrao: "correio",
  observacoes: "",
};

export default function ClienteForm({ cliente, onSave, onClose }: Props) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    if (cliente) {
      setForm(cliente);
    }
  }, [cliente]);

  function handleChange(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const novo: Cliente = {
      id: cliente?.id ?? gerarId(),
      criadoEm: cliente?.criadoEm ?? new Date().toISOString(),
      ...form,
    };
    onSave(novo);
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 sticky top-0 bg-white">
          <h2 className="font-semibold text-lg text-neutral-900">
            {cliente ? "Editar Cliente" : "Novo Cliente"}
          </h2>
          <button onClick={onClose} className="text-neutral-400 hover:text-neutral-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <div>
            <label className="text-sm font-medium text-neutral-700">Nome / Razão Social *</label>
            <input
              required
              value={form.nomeRazaoSocial}
              onChange={(e) => handleChange("nomeRazaoSocial", e.target.value)}
              className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-neutral-700">CNPJ/CPF</label>
              <input
                value={form.cnpjCpf}
                onChange={(e) => handleChange("cnpjCpf", e.target.value)}
                className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-neutral-700">Inscrição Estadual</label>
              <input
                value={form.inscricaoEstadual}
                onChange={(e) => handleChange("inscricaoEstadual", e.target.value)}
                className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-neutral-700">Telefone/WhatsApp *</label>
              <input
                required
                value={form.telefoneWhatsapp}
                onChange={(e) => handleChange("telefoneWhatsapp", e.target.value)}
                placeholder="(00) 00000-0000"
                className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-neutral-700">E-mail</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
              />
            </div>
          </div>

          <div className="border-t border-neutral-100 pt-4">
            <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide mb-3">Endereço</p>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <label className="text-sm font-medium text-neutral-700">CEP</label>
                <input
                  value={form.cep}
                  onChange={(e) => handleChange("cep", e.target.value)}
                  className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
                />
              </div>
              <div className="col-span-2">
                <label className="text-sm font-medium text-neutral-700">Endereço</label>
                <input
                  value={form.endereco}
                  onChange={(e) => handleChange("endereco", e.target.value)}
                  className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
                />
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium text-neutral-700">Número</label>
                <input
                  value={form.numero}
                  onChange={(e) => handleChange("numero", e.target.value)}
                  className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-neutral-700">Bairro</label>
                <input
                  value={form.bairro}
                  onChange={(e) => handleChange("bairro", e.target.value)}
                  className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-neutral-700">Cidade</label>
                <input
                  value={form.cidade}
                  onChange={(e) => handleChange("cidade", e.target.value)}
                  className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-neutral-700">Estado</label>
                <select
                  value={form.estado}
                  onChange={(e) => handleChange("estado", e.target.value)}
                  className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
                >
                  {ESTADOS.map((uf) => (
                    <option key={uf} value={uf}>{uf}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-neutral-700">Forma de envio padrão</label>
            <select
              value={form.formaEnvioPadrao}
              onChange={(e) => handleChange("formaEnvioPadrao", e.target.value as FormaEnvio)}
              className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
            >
              {Object.entries(FORMA_ENVIO_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-neutral-700">Observações</label>
            <textarea
              value={form.observacoes}
              onChange={(e) => handleChange("observacoes", e.target.value)}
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
              Salvar Cliente
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
