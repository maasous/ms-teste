"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Cliente, Pedido } from "./types";
import { loadClientes, saveClientes, loadPedidos, savePedidos } from "./storage";

interface DataContextType {
  clientes: Cliente[];
  pedidos: Pedido[];
  addCliente: (c: Cliente) => void;
  updateCliente: (c: Cliente) => void;
  deleteCliente: (id: string) => void;
  addPedido: (p: Pedido) => void;
  updatePedido: (p: Pedido) => void;
  deletePedido: (id: string) => void;
  loaded: boolean;
}

const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setClientes(loadClientes());
    setPedidos(loadPedidos());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) saveClientes(clientes);
  }, [clientes, loaded]);

  useEffect(() => {
    if (loaded) savePedidos(pedidos);
  }, [pedidos, loaded]);

  const addCliente = (c: Cliente) => setClientes((prev) => [...prev, c]);
  const updateCliente = (c: Cliente) =>
    setClientes((prev) => prev.map((x) => (x.id === c.id ? c : x)));
  const deleteCliente = (id: string) =>
    setClientes((prev) => prev.filter((x) => x.id !== id));

  const addPedido = (p: Pedido) => setPedidos((prev) => [...prev, p]);
  const updatePedido = (p: Pedido) =>
    setPedidos((prev) => prev.map((x) => (x.id === p.id ? p : x)));
  const deletePedido = (id: string) =>
    setPedidos((prev) => prev.filter((x) => x.id !== id));

  return (
    <DataContext.Provider
      value={{
        clientes,
        pedidos,
        addCliente,
        updateCliente,
        deleteCliente,
        addPedido,
        updatePedido,
        deletePedido,
        loaded,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
}
