import { useState } from "react";
import {
  Download,
  Filter,
  Globe,
  Instagram,
  MessageCircle,
  MoreHorizontal,
  Search,
} from "lucide-react";
import { orders as allOrders } from "../data/mock";
import type { Order, OrderStatus } from "../types";
import { formatCurrency, statusLabels } from "../utils";

const statusStyles: Record<OrderStatus, string> = {
  pending: "bg-warning/15 text-warning border-warning/30",
  processing: "bg-accent/15 text-accent border-accent/30",
  shipped: "bg-accent-muted/20 text-accent border-accent-muted/30",
  delivered: "bg-success/15 text-success border-success/30",
  cancelled: "bg-danger/15 text-danger border-danger/30",
};

const channelIcons = {
  web: Globe,
  instagram: Instagram,
  whatsapp: MessageCircle,
};

const filters: { id: OrderStatus | "all"; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "pending", label: "Pendientes" },
  { id: "processing", label: "En proceso" },
  { id: "shipped", label: "Enviados" },
  { id: "delivered", label: "Entregados" },
  { id: "cancelled", label: "Cancelados" },
];

export function OrdersView() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all");

  const filtered = allOrders.filter((order) => {
    const matchesSearch =
      order.customer.toLowerCase().includes(search.toLowerCase()) ||
      order.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalFiltered = filtered.reduce((s, o) => s + o.total, 0);

  return (
    <div className="animate-fade-in flex h-full flex-col">
      <header className="border-b border-border px-6 py-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Pedidos</h1>
            <p className="mt-1 text-sm text-text-muted">
              {filtered.length} pedidos · {formatCurrency(totalFiltered)} en total
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm text-text-muted transition-colors hover:bg-surface-overlay hover:text-text"
            >
              <Download className="h-4 w-4" />
              Exportar
            </button>
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg bg-accent-muted px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              + Nuevo pedido
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <div className="flex min-w-[200px] flex-1 items-center gap-2 rounded-lg border border-border bg-surface-raised px-3 py-2 max-w-md">
            <Search className="h-4 w-4 text-text-subtle" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por cliente o ID..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-text-subtle"
            />
          </div>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-text-muted hover:bg-surface-overlay"
          >
            <Filter className="h-4 w-4" />
            Más filtros
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setStatusFilter(f.id)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                statusFilter === f.id
                  ? "border-accent bg-accent-glow text-accent"
                  : "border-border text-text-muted hover:border-border/80 hover:text-text"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </header>

      <div className="flex-1 overflow-auto px-6 py-4">
        <div className="overflow-hidden rounded-xl border border-border">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-raised text-xs uppercase tracking-wider text-text-subtle">
                <th className="px-5 py-3.5 font-medium">Pedido</th>
                <th className="px-5 py-3.5 font-medium">Cliente</th>
                <th className="px-5 py-3.5 font-medium">Canal</th>
                <th className="px-5 py-3.5 font-medium">Artículos</th>
                <th className="px-5 py-3.5 font-medium">Total</th>
                <th className="px-5 py-3.5 font-medium">Estado</th>
                <th className="px-5 py-3.5 font-medium">Fecha</th>
                <th className="px-5 py-3.5 font-medium w-10" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle bg-surface-raised/50">
              {filtered.map((order) => (
                <OrderRow key={order.id} order={order} />
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="py-12 text-center text-sm text-text-muted">
              No hay pedidos que coincidan con tu búsqueda
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function OrderRow({ order }: { order: Order }) {
  const ChannelIcon = channelIcons[order.channel];
  return (
    <tr className="transition-colors hover:bg-surface-overlay/50">
      <td className="px-5 py-4">
        <span className="font-mono text-xs font-medium text-accent">{order.id}</span>
      </td>
      <td className="px-5 py-4">
        <p className="font-medium">{order.customer}</p>
        <p className="text-xs text-text-subtle">{order.email}</p>
      </td>
      <td className="px-5 py-4">
        <span className="inline-flex items-center gap-1.5 rounded-md bg-surface px-2 py-1 text-xs capitalize text-text-muted">
          <ChannelIcon className="h-3.5 w-3.5" />
          {order.channel}
        </span>
      </td>
      <td className="px-5 py-4 text-text-muted">{order.items}</td>
      <td className="px-5 py-4 font-medium">{formatCurrency(order.total)}</td>
      <td className="px-5 py-4">
        <span
          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusStyles[order.status]}`}
        >
          {statusLabels[order.status]}
        </span>
      </td>
      <td className="px-5 py-4 text-text-muted">{order.date}</td>
      <td className="px-5 py-4">
        <button
          type="button"
          className="rounded-lg p-1.5 text-text-subtle hover:bg-surface hover:text-text-muted"
        >
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </td>
    </tr>
  );
}
